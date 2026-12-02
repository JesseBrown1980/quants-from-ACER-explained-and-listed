// Restored executable Asolaria GNN scorer adapter.
// Source lineage: JesseBrown1980/bigpickle-rebuild/src/asolaria-score.mjs
// This is an integration/orchestration module, not a trained checkpoint.
// Live service evidence and route limits are in docs/10-reverse-gain-recovery.md.

import { createHash } from 'node:crypto';
import http from 'node:http';

const sha16 = (value) => createHash('sha256').update(String(value)).digest('hex').slice(0, 16);

export const L4_STATUS = Object.freeze({
  port: 4793,
  role: 'GSLGNN inference service',
  checkpoint: 'gslgnn_w9_3_seq47_v2.pt',
});

function requestJson({ host = '127.0.0.1', port, path, body, timeoutMs = 2500 }) {
  return new Promise((resolve) => {
    const payload = JSON.stringify(body);
    const req = http.request({
      hostname: host,
      port,
      path,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); } catch { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
    req.setTimeout(timeoutMs, () => { req.destroy(); resolve(null); });
    req.write(payload);
    req.end();
  });
}

async function queryFabricGNN(pid, content, opts = {}) {
  const result = await requestJson({
    host: opts.fabric_host || '127.0.0.1',
    port: opts.fabric_port || 4949,
    path: '/api/gnn/score',
    timeoutMs: opts.fabric_timeout_ms || 1500,
    body: { pid, content_sha16: sha16(content) },
  });
  if (!result?.ok) return { g1: null, g2: null, g3: null, g4_state: null };
  return {
    g1: Number.isFinite(result.g1) ? +result.g1.toFixed(4) : null,
    g2: Number.isFinite(result.g2) ? +result.g2.toFixed(4) : null,
    g3: Number.isFinite(result.g3) ? +result.g3.toFixed(4) : null,
    g4_state: typeof result.g4_state === 'string' ? result.g4_state : null,
  };
}

async function inferGraph(nodes, edges, edgeFeatures, opts = {}) {
  const result = await requestJson({
    host: opts.host || '127.0.0.1',
    port: opts.port || 4792,
    path: '/infer',
    timeoutMs: opts.timeoutMs || 2500,
    body: { nodes, edges, edge_features: edgeFeatures },
  });
  if (!result?.ok) return null;
  const value = Array.isArray(result.scores) ? result.scores[0] : result.scores;
  return Number.isFinite(value) ? value : null;
}

export function shannonSignal(content) {
  const bytes = Buffer.from(String(content), 'utf8');
  const bins = new Array(12).fill(0);
  for (const byte of bytes) bins[byte % 12]++;
  const total = bins.reduce((sum, count) => sum + count, 0) || 1;
  const entropy = -bins.reduce((sum, count) => {
    if (!count) return sum;
    const probability = count / total;
    return sum + probability * Math.log2(probability);
  }, 0);
  return { H: +entropy.toFixed(4), score: +(entropy / Math.log2(12)).toFixed(4), parts: 12 };
}

export function shaBaseline(pid, content) {
  const digest = sha16(`${pid}|${content}`);
  return (parseInt(digest.slice(0, 4), 16) % 1000) / 1000;
}

export function reverseGain(score) {
  if (typeof score !== 'number' || !Number.isFinite(score) || score < 0 || score > 1) {
    throw new TypeError('score must be finite and in [0, 1]');
  }
  const reverseRisk = +(1 - score).toFixed(4);
  const promoted = score >= 0.72 && reverseRisk <= 0.28;
  return {
    reverseRisk,
    promoted,
    mark: promoted ? 'FORWARD_GNN_MARK_GENIUS' : 'REVERSE_GAIN_MARK_MISTAKE',
  };
}

export async function score(pid, content, opts = {}) {
  if (typeof pid !== 'string' || !pid || typeof content !== 'string') {
    throw new TypeError('score requires a nonempty PID and string content');
  }
  const pidHash = sha16(pid);
  const contentHash = sha16(content);
  const features = (hash) => Array.from(
    { length: 6 }, (_, index) => parseInt(hash.slice(index * 2, index * 2 + 2), 16) / 255,
  );
  const edgeFeatures = [0, 1, 2].map((index) => parseInt(contentHash.slice(index * 2, index * 2 + 2), 16) / 255);
  const signals = {};
  const provenance = [];
  const nodes = [features(pidHash), features(contentHash)];
  const graph = { edges: [[0, 1]], edgeFeatures: [edgeFeatures] };

  if (!opts.skipL0) {
    const l0 = await inferGraph(nodes, graph.edges, graph.edgeFeatures, { ...opts, port: opts.l0_port || 4792 });
    if (l0 !== null) { signals.l0 = +l0.toFixed(4); provenance.push('L0:EdgeLevelGNN'); }
  }
  if (!opts.skipL4) {
    const l4 = await inferGraph(nodes, graph.edges, graph.edgeFeatures, { ...opts, port: opts.l4_port || 4793 });
    if (l4 !== null) { signals.l4 = +l4.toFixed(4); provenance.push('L4:GSLGNN'); }
  }
  if (!opts.skipFabricGNN) {
    const fabric = await queryFabricGNN(pid, content, opts);
    for (const name of ['g1', 'g2', 'g3']) {
      if (fabric[name] !== null) {
        signals[name] = fabric[name];
        provenance.push(`${name.toUpperCase()}:in-process`);
      }
    }
    if (fabric.g4_state) {
      signals.g4_state = fabric.g4_state;
      provenance.push(`G4:${fabric.g4_state}`);
    }
  }
  signals.shannon = shannonSignal(content).score;
  signals.baseline = +shaBaseline(pid, content).toFixed(4);
  provenance.push('Shannon:deterministic', 'SHA:baseline');

  const weights = { l0: 0.30, l4: 0.15, g1: 0.10, g2: 0.10, g3: 0.10, shannon: 0.15, baseline: 0.10 };
  let weighted = 0;
  let weightSum = 0;
  for (const [name, weight] of Object.entries(weights)) {
    if (typeof signals[name] === 'number') {
      weighted += signals[name] * weight;
      weightSum += weight;
    }
  }
  const composite = +(weighted / weightSum).toFixed(4);
  return {
    pid,
    composite,
    signals,
    provenance: provenance.join('+'),
    l0_real: signals.l0 !== undefined,
    l4_real: signals.l4 !== undefined,
    g3_real: signals.g3 !== undefined,
    g4_state: signals.g4_state || null,
    ...reverseGain(composite),
  };
}

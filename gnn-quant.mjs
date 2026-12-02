// Small faithful port of HyperBEHCS's JL primitives used by Revolver-10k G3.
// Source: C:/HyperBEHCS/lib/hyperbehcs-core.cjs (sha256 recorded in docs/10).
import { createHash } from 'node:crypto';

const sha256 = (value) => createHash('sha256').update(String(value ?? ''), 'utf8').digest('hex');
const round = (value, places = 12) => {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
};

const META_FIELDS = Object.freeze([
  'room_id', 'port_outer', 'port_inner', 'elapsed_ms',
  'stdout_len', 'ok', 'ts_ms', 'job_seq',
]);

export function vectorFromEnvelope(env = {}) {
  return META_FIELDS.map((key) => {
    const value = Number(env[key] ?? 0);
    return Number.isFinite(value) ? value : 0;
  });
}

function normalizeVector(vector) {
  const norm = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
  return norm === 0 ? vector.map(() => 0) : vector.map((value) => round(value / norm));
}

function achlioptasWeight(seed, row, col) {
  const bucket = Number.parseInt(sha256(`${seed}|${row}|${col}`).slice(0, 12), 16) % 6;
  if (bucket === 0) return Math.sqrt(3);
  if (bucket === 1) return -Math.sqrt(3);
  return 0;
}

export function quantMetadata(env, mode = 'jl', options = {}) {
  if (mode !== 'jl') throw new Error(`unsupported quant mode: ${mode}`);
  const source = normalizeVector(vectorFromEnvelope(env));
  const seed = String(options.seed || 'revolver-10k');
  const targetDimension = Math.max(1, Math.min(4096,
    Math.round(options.targetDimension || Math.ceil(Math.sqrt(source.length || 1) * 2))));
  const scale = 1 / Math.sqrt(targetDimension);
  const vector = [];
  for (let row = 0; row < targetDimension; row += 1) {
    let sum = 0;
    for (let col = 0; col < source.length; col += 1) {
      sum += achlioptasWeight(seed, row, col) * source[col];
    }
    vector.push(round(sum * scale));
  }
  return { algorithm: 'johnson-lindenstrauss-achlioptas-sparse.v1', vector };
}

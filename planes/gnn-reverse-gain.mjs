// G3 reverse-gain plane recovered from Revolver-10k's internal implementation.
// This is a deterministic quantized-metadata scorer, not a trained checkpoint.
import { quantMetadata, vectorFromEnvelope } from '../gnn-quant.mjs';

let scored = 0;
let maskFlipped = 0;
let honest = 0;
let lastSign = 0;

function jlMagnitude(env) {
  vectorFromEnvelope(env);
  const packet = quantMetadata(env, 'jl');
  const vector = packet?.vector ?? [];
  const magnitude = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));
  return magnitude || 0.001;
}

export function mineReverseGain(env = {}, { maskGlyphs = [] } = {}) {
  const glyph = env.glyph || '';
  const isMask = new Set(maskGlyphs).has(glyph);
  const sign = isMask ? -1 : 1;
  const distance = jlMagnitude(env);
  const score = sign * distance;
  scored += 1;
  if (isMask) maskFlipped += 1;
  else honest += 1;
  lastSign = sign;
  return { score, mask_flipped: isMask, sign, glyph, jl_distance: distance };
}

export function state({ maskGlyphCount = null } = {}) {
  const total = scored || 1;
  return {
    plane: 'gnn-reverse-gain',
    scored,
    sign_distribution: {
      positive: honest,
      negative: maskFlipped,
      pos_ratio: honest / total,
      neg_ratio: maskFlipped / total,
    },
    last_sign: lastSign,
    mask_glyph_count: maskGlyphCount,
  };
}

export function wire(bus, options = {}) {
  if (!bus || typeof bus.register !== 'function') return;
  bus.register('gnn-reverse-gain', 'mineReverseGain', (tuple) => {
    const result = mineReverseGain(tuple, options);
    if (typeof bus.publish === 'function') {
      try { bus.publish('gnnReverseGain', { glyph: tuple?.glyph, score: result.score, sign: result.sign }); }
      catch { /* bus publication is best effort, as in the source plane */ }
    }
    return result;
  });
}

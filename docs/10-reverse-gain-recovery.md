# Reverse-gain GNN recovery and integration

This recovery contains the internal G3 reverse-gain plane, its local quantization dependency, and the separate BigPickle ensemble client. It keeps four evidence layers distinct: PID registration, executable implementation, service/process visibility, and inference receipts.

## Registered identity and source lineage

The PID Registration Office records `gnn-reverse-gain` as canonical PID `04f694deccace339`, Hilbert 1046, in the G1 edge-mining / G2 forward-genius / G3 reverse-gain sequence. The internal executable source was located manually at `C:/asolaria-acer/packages/revolver-10k/src/planes/gnn-reverse-gain.mjs`. Its bus integration is in `src/quant-bus.mjs`, where G3 contributes a digest of sign, score, and glyph to `gnn_reverse_quant`. BigPickle is a reflection of this local runtime: its scorer is an ensemble consumer, not the source of the G3 plane.

The recovered G3 imports `quantMetadata` and `vectorFromEnvelope` from Revolver-10k's `omniquant.mjs`. The quantizer wraps `C:/HyperBEHCS/lib/hyperbehcs-core.cjs`. The public implementation here preserves the scoring calculation and bus event shape while separating the mask-glyph set into caller-supplied configuration. The source set contains person-identifying/adversary labels, so those literal values are not included in this public repository. Supply the authorized local set as `wire(bus, { maskGlyphs })` or `mineReverseGain(env, { maskGlyphs })`.

## G3 implementation

[`planes/gnn-reverse-gain.mjs`](../planes/gnn-reverse-gain.mjs) computes a deterministic JL magnitude from the eight numeric tuple fields, assigns negative sign to glyphs in the injected mask set and positive sign otherwise, returns `{ score, mask_flipped, sign, glyph, jl_distance }`, and optionally wires the handler onto a compatible local bus. State counters retain the source plane's scored/sign distribution behavior.

[`gnn-quant.mjs`](../gnn-quant.mjs) is the minimal local port of HyperBEHCS's `johnsonLindenstrauss` implementation and the Revolver-10k envelope vector ordering. It uses the same normalized 8-field vector, `revolver-10k` seed, sparse Achlioptas weights, target dimension, and rounding. It exposes only the JL mode needed by G3.

This is executable in-process system code, but it is not a trained neural checkpoint. Its name and lineage remain G3 reverse-gain plane; the scoring primitive is deterministic JL metadata magnitude plus a mask-glyph sign rule.

## BigPickle ensemble client and gate

[`asolaria-score.mjs`](../asolaria-score.mjs) remains the separate ensemble consumer. It builds hash features, calls L0/L4 and the fabric GNN score route, combines returned signals with Shannon and SHA baseline signals, then applies the forward/reverse threshold gate. These service calls do not invoke the internal `mineReverseGain` function. The recovered G3 plane can be wired directly to a local bus with its mask configuration, while the ensemble client is opt-in and independently configurable.

## Live integration evidence

The host8 task-manager feed reported the L0 service on `:4792` and L4 service on `:4793` as `RUNNING`. Those are service-manager observations; no inference call was fired in this recovery. The BigPickle client's `/api/gnn/score` route is present in source, but no live score receipt was obtained. Earlier read-route inspection showed `/api/gnn/topN` and not `/api/gnn/score`. Process visibility, route presence, G3 source execution, and an inference receipt therefore remain separate claims.

## Related gaps identified

- Public G3 mask behavior is configurable, but the authorized local mask-glyph values are intentionally not shipped here.
- The target repository does not include the Revolver-10k `quant-bus`; callers must use `wire(bus, config)` with a compatible bus or invoke `mineReverseGain` directly.
- BigPickle's ensemble adapter still depends on live `:4792`, `:4793`, and `:4949/api/gnn/score` response contracts. Its existence is not proof that those routes return a score.
- No G3 runtime receipt was generated, and no model-training claim is made for G3.

## Provenance and verification

- G3 source: `C:/asolaria-acer/packages/revolver-10k/src/planes/gnn-reverse-gain.mjs`.
- Runtime wire: `C:/asolaria-acer/packages/revolver-10k/src/quant-bus.mjs`, `_enrichGnnTrioSync`.
- Envelope adapter: `C:/asolaria-acer/packages/revolver-10k/src/omniquant.mjs`.
- JL engine: `C:/HyperBEHCS/lib/hyperbehcs-core.cjs`, `johnsonLindenstrauss`.
- BigPickle consumer lineage: `JesseBrown1980/bigpickle-rebuild/src/asolaria-score.mjs`.
- The quantizer is a compact source-derived port; parity against the original runtime was not executed in this recovery.
- No test or live inference command was run.

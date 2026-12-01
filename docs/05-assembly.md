# Assembly and verification

This is the dependency order for reading and assembling the machinery. Each row says what the consumer needs; no stage can infer an omitted byte, model or codebook from a short digest.

| Order | Component | Required input/dependency | Output and acceptance check |
|---:|---|---|---|
| 1 | Source and framing | Source bytes/vector, length, source digest, scope/license | Stable source handle and framed input |
| 2 | Alphabet/codebook | Versioned symbol-ID map, bit width/order, padding | Decodable exact representation |
| 3 | Quant engine | Versioned function IDs, parameters, seed, fixed input field order | Quant values and metadata; error/fidelity receipt for lossy views |
| 4 | HBP tuple encoder | Field order, widths, endian, schema version | Serialized tuple bytes; test parse/re-emit equality |
| 5 | HBI/PID/address binder | Identity namespace, full content hash, index/store | Addressed row resolves to declared body/extent |
| 6 | Cube/selector | Handle, selector axis schema, target/runtime/signgate | Selector validates against the owning schema |
| 7 | Model/watcher | Specific plane or model class, checkpoint SHA, feature dimensions, graph edges | Score with explicit model and signal provenance |
| 8 | Recovery | Retained body or CRT moduli/residues plus framing | Inverse/reprojection/checksum passes before emit |
| 9 | White-room/GULP update | Candidate, evidence, authority, state-update rule | Keep/hold/release decision and versioned cube update |
| 10 | Recursive floor | Prior bytes, floor codec, charged Omega seed and state | Reverse decode; length and full SHA check per floor |

## May vector-envelope path

1. Construct the eight fields in the exact `META_FIELDS` order.
2. Call JL, Turbo, Polar and spherical Triple on the same vector. Pin the default `bits=8`, seed `revolver-10k`, and exact engine revision when reproducing the default result.
3. Pack each code array with its declared field width. Hash the code bytes to form compact fingerprints. Attach proof and the 16-position authority vector as separate fields.
4. Emit/consume the envelope through the HBP-compatible row schema. To reproduce quant fingerprints, retain the original parameters and bytes; a 16-character SHA prefix alone does not reconstruct them.
5. If selecting trained scoring, invoke the separately named model/plane, carry its signal provenance and do not substitute SHA fallback for the learned result.

## Large-message Quant8 path

1. Convert the numerical source to the declared sequence/type and pin the JavaScript runtime semantics for the count-sketch index.
2. Run the D=1024 count-sketch, normalization and eight derived views.
3. Serialize exactly Turbo, sign bitset, Zeta bucket bytes and histogram counters in the declared byte order to reach 3,200 bytes.
4. Preserve the omitted Triple/Quadruple/von-Mangoldt values and scale separately if a consumer needs them.
5. Test fidelity against the source for the intended task. The benchmark timing receipt does not supply a fidelity guarantee.

## Neural scoring path

1. Select L0 or L4 and record model class, checkpoint SHA, framework/PyG path, model dimensions and feature schema.
2. For the checked-in caller shape, create two six-feature node vectors from the PID and content digest bytes. Construct the edge `[[0,1]]`; L0 also takes one three-value edge-feature vector.
3. Load only the matching checkpoint in its server. L0 is 4792 with `baseline_model.pt`; L4 is 4793 with `gslgnn_w9_3_seq47_v2.pt`.
4. Record whether the response came from a real endpoint. If unreachable, the scorer can still return Shannon/SHA values; label that fallback and leave neural signals absent.
5. Keep the label-imbalance caveat next to GSLGNN's historical score. Rebalance and independently validate before using accuracy as a deployment-quality claim.

## Exact recovery and recursive decode

For lookup, fetch the retained body and verify its full SHA-256 and expected length. For CRT, verify pairwise coprimality, declared range, residue count/order and `M` capacity, reconstruct by the formula in the catalog, then check the source digest and all independent projections. For recursive floors, decode F4096→F1024→F256→F64→original, checking each stage. Include decoder, model, codebook, Omega seed, learned state and residual sizes in any compression comparison.

## Current evidence boundaries

- The public May adapter and engine sources specify their functions and envelope wire fields. The 2026 combined engine source specifies its imports and held-safe modes.
- The model repository contains actual checkpoint blobs. The local GSLGNN manifest specifies a full digest and metrics; this guide also hashes the public repository's checkpoint blobs independently.
- The Q-Prism contract labels its fixture synthetic and its metal-kernel execution staged with E=0. It specifies the format and handles; that document is not a live production run.
- The Omega integration README labels integrated codec build in progress, full Hutter score pending decoder/state charge, and physical interpretation unverified.
- The current fabric query returned an acknowledgment, not a technical verdict. The recall search endpoint failed to respond. The live read-only host8 pipe returned descriptors and states several routes are gated. No runtime was launched for this documentation task.
- Rust 1.81 clippy and release build succeeded for the existing GitHub viewer source. Its configured output path could not be created in the permitted workspace by the viewer process, so no new viewer artifact or run receipt is claimed.

The README labels a technical description rather than a fully assembled runnable distribution. To make a single executable distribution, each owner must supply versioned manifests and tests at the interfaces above, especially platform-stable tuple encoding, the exact codebook bytes, joined model-service packaging, April-source receipts and a complete decoder/state cost ledger.

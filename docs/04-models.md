# GNNs, reverse gain, FNNs, and trained checkpoints

The BigPickle ensemble consumer and threshold gate are recovered in [`asolaria-score.mjs`](../asolaria-score.mjs). The internal G3 reverse-gain plane and its JL metadata quantizer are recovered separately in [`planes/gnn-reverse-gain.mjs`](../planes/gnn-reverse-gain.mjs) and [`gnn-quant.mjs`](../gnn-quant.mjs); source lineage, local bus wiring, and runtime limits are documented in [reverse-gain recovery](10-reverse-gain-recovery.md).

Current runtime status: the separate host8 GNN dispatch bridge’s 2026-12-01 read-only HBP status reported `gnn_ready=0`,
no ingested frame, and no score; parity was unproven and the legacy Node bridge was not retired. This snapshot does not
erase the nine included checkpoints or historical service documentation; this host8 surface did not demonstrate live
inference. See [live status and gaps](09-live-status-and-gaps.md).

Current runtime status: the separate host8 GNN dispatch bridge’s 2026-12-01 read-only HBP status reported `gnn_ready=0`,
no ingested frame, and no score; parity was unproven and the legacy Node bridge was not retired. This snapshot does not
erase the nine included checkpoints or historical service documentation; this host8 surface did not demonstrate live
inference. See [live status and gaps](09-live-status-and-gaps.md).

The machinery includes both trained neural checkpoints and deterministic in-process graph signals. They are connected, but a “GNN score” does not identify one model or one execution path.

## Eight score signals

The BigPickle scorer assembles eight signals under its “7-GNN ensemble” label:

| Signal | Implementation | Input / role |
|---|---|---|
| L0 EdgeLevelGNN | Trained checkpoint service, port 4792 | Two six-value nodes, one edge, three edge features |
| L4 GSLGNN | Trained checkpoint service, port 4793 | Six-value node features and edge list; graph structure learning plus edge score |
| G1 edge mining | In-process fabric plane | Authority context × JL-derived edge weight |
| G2 forward genius | In-process fabric plane | Candidate path confidence from its forward features |
| G3 reverse gain | In-process fabric plane | Reverse/error signal; detects sign and gain changes in the proposed path |
| G4 GLSM | In-process five-state controller | `DESCRIBED → EDGE_MINED → PATH_FOUND → MISTAKE_FLAGGED or CONVERGED` |
| OmniShannon | Deterministic entropy/novelty signal | Twelve byte-residue bins and normalized Shannon entropy |
| SHA baseline | Deterministic fallback | Stable digest-derived scalar when learned services are unavailable |

The scorer advertises composite weights L0 .30, L4 .15, G1 .10, G2 .10, G3 .10, Shannon .15 and baseline .10, normalized over the numeric signals that arrive. G4 contributes a state, not a weighted float. If the GNN/fabric endpoints fail, the code still returns Shannon and SHA baseline. That fallback makes scoring available; it does not mean trained inference ran.

For entropy signal `H=−Σp_b log₂ p_b`, the code bins bytes by `b mod 12` and returns `H/log₂(12)`. For the deterministic reverse-gain gate, `reverseRisk=1−score`; promotion requires score ≥ .72 and risk ≤ .28. Those two conditions are algebraically equivalent at the stated precision. This scorer gate is distinct from learned G3 reverse-gain inference.

G1/G2/G3 are imported lazily by the quant bus and are opt-in. G3 emits a `gnn_reverse_quant` digest of its sign/score/glyph result. Its scorer is deterministic JL metadata magnitude with a sign flip for configured mask glyphs; it is an internal plane, not a trained checkpoint. Private adversary glyph values stay outside this public guide and are supplied by the authorized runtime configuration.

## Trained checkpoint inventory

This repository includes the nine actual trained checkpoint files under [`models/`](../models/), copied byte-for-byte from `JesseBrown1980/Asolaria-fnns-trained-and-reverse-gnns-many`. Byte lengths and full SHA-256 identities are in [`checkpoints.hbp`](../data/checkpoints.hbp). These are checkpoints, not all required by every path.

| Architecture/role | Checkpoint family | Consumer |
|---|---|---|
| EdgeLevelGNN baseline | `baseline_model.pt` | `inference_server.py`, port 4792 |
| PrototypeGNN | `prototype_model.pt`, `prototype_model_run2.pt`, `prototype_model_run3.pt` | Prototype inference service and research runs |
| ContrastiveGNN | `contrastive_model.pt`, `contrastive_model_run2.pt`, `contrastive_model_run3.pt` | Contrastive training/inference experiments |
| GSLGNN | `gslgnn_w9_3_seq47.pt`, `gslgnn_w9_3_seq47_v2.pt` | `gslgnn_inference_server.py`, port 4793 |

The source and server define neural layers with `torch.nn.Linear` (FNN/MLP heads) and graph convolution. GSLGNN has a learned adjacency branch, an original-graph branch, two 64-hidden-dimension layers per branch and an edge classifier `4h → h → h/2 → classes`. It joins endpoint embeddings from both branches. At inference, it emits the positive-class probability.

The public GSLGNN v2 manifest specifies six node input features, hidden width 64, a `109`-node/`315,249`-edge corpus with 40 benign and 315,209 suspicious labels, and test accuracy 0.999154, recall 1.0, F1 0.999577. The label distribution is extremely imbalanced; an always-positive predictor is already near 0.999 accuracy. The manifest itself says this is label-rule learnability and fit-for-body-tally scoring, not broad generalization. Keep that limitation next to the metric.

The server expects each node row to contain six floats and at least one edge. Its v2 checkpoint digest is `9e50723b10c9de5c27baa5bc9386340bf72f76bcae2877064a47e4627a86602c`. It loads a state dict after key remapping to accommodate PyTorch Geometric variants. L0's service also loads `baseline_model.pt` and expects six features per node, pairs of edge endpoints, and three values per edge feature. The BigPickle caller constructs its six features from stable digest bytes. It calls the two ports independently.

## Model bytes required versus optional

For the May envelope-only quant path, no trained checkpoint is needed. The four quant functions and SHA helpers are deterministic code. For in-process G1/G2/G3, their plane modules and the fabric host are needed, but the service checkpoint files are not those plane implementations. For L0/L4 neural inference, load the appropriate Python model class, exact checkpoint, PyTorch/PyG-compatible environment, feature schema and server adapter. For exact Path 1/2 recovery, the model may rank or propose; retained data, CRT parameters and exact verifiers own restoration. For a recursive archive, every decoder, model, learned state, codebook, seed and residual used by prediction must be shipped or regenerated and charged.

The model repository documents nine model files and inference/training code. Local memory describes additional archive checkpoint families and reports them as 54–118 KB, but this publication's checkpoint table records the actual public repository blob bytes and hashes. Metrics are historical training results, not a new reproduction run.

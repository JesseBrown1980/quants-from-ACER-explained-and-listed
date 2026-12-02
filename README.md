# Quants from ACER — formulas, machinery, and connections

This repository maps Jesse Brown's Asolaria quant machinery from the April–May discovery context through the combined engine, Q-Prism, trained neural models, descendant learning bodies, and later recursive Omnibit floors. It explains what each part consumes, produces, and needs from the others.

The system composes **representation → local quant views → addressing → observation/recovery → learning → the next pass**, at multiple levels. The 28-entry atlas is a catalog of different kinds of operators and carriers, not a single 28-step function. The original eight-family naming, four May vector functions, four-scalar QUANT4 address route, 28 catalog slots, and 40 directional operators describe different scopes.

| Read | Contents |
|---|---|
| [Complete catalog and formulas](docs/01-quant-catalog.md) | All 28 slots, equations, parameters, variants, exactness contracts |
| [How the machinery connects](docs/02-wiring.md) | Calls, envelopes, tuple layout, selectors, recovery paths, learning and recursive floors |
| [Alphabets, codecs, keys, and state](docs/03-codecs-and-keys.md) | Codebooks, framing, identity keys, cryptographic roles, retained bodies and decoder dependencies |
| [GNNs, reverse gain, FNNs, and trained models](docs/04-models.md) | Architectures, checkpoint inventory, feature contracts, ensemble weights and training provenance |
| [Assembly and verification](docs/05-assembly.md) | Dependency order, executable entry points, readiness gates and known integration boundaries |
| [Chronology and evidence](docs/06-evidence.md) | Dates, source scopes, preserved corrections and outstanding evidence |
| [Source index](docs/SOURCES.md) | Public source links and content hashes for the inspected local sources |
| [Machine-readable registry](data/quant-registry.hbp) | Stable catalog IDs and source-owner pointers |
| [Checkpoint inventory](data/checkpoints.hbp) | Actual checkpoint byte lengths and SHA-256 identities |
| [Alphabet and usage vocabulary guide](docs/07-alphabets-and-usage-words.md) | The fixed 1,024-glyph codebook and the distinct usage-derived operational vocabulary |
| [Tuple-compatible MCP/plane engines](docs/08-mcp-engines.md) | BPI/HBP tuple consumers, producers, and tool-engine boundaries |
| [Live status and remaining gaps](docs/09-live-status-and-gaps.md) | Current HBP host8 readout, publication state, and specific evidence gaps |
| [Tuple-engine registry](data/tuple-engines.hbp) | Compact engine, tuple, MCP surface, and authority map |
| [Reverse-gain recovery and integrations](docs/10-reverse-gain-recovery.md) | G3 executable adapter, service wiring, PID lineage, and live process evidence |
| [Executable ensemble integration](asolaria-score.mjs) | L0/L4 plus fabric G1–G4 scorer adapter with G3 reverse-gain gate |
| [`alphabet-1024.json`](alphabet-1024.json) | Included ordered 1,024-symbol glyph-to-ID codebook |
| [`models/`](models/) | Included trained GNN/FNN checkpoint weights |

```mermaid
flowchart TD
    A[Source bytes, events, vectors] --> B[Exact representation at level L]
    B --> C[Local quant bundle]
    C --> D[Envelope: quant views, evidence, authority]
    D --> E[Brown-Hilbert address, PID, HBI, cube selector]
    E --> F[Consumers and candidate recovery]
    F --> G[Reprojection, exact checks, Hookwall and white room]
    G --> H[Learned cubes, catalog updates, GULP]
    H --> C
    B --> I[Framed translator to level L+1]
    I --> J[Repeat local composition]
```

**Evidence vocabulary.** `MEASURED` names a measurement with its scope and receipt. `SOURCE_INSPECTED` means the stated implementation was read; it does not assert that every service is executing today. `CANON` identifies the preserved architectural/operator record. `UNVERIFIED` identifies a specific unanswered binding or runtime question. Historical measured results retain their dates. The new publication does not recast them as new experiments.

The five contracts are exact representation, lossy numerical sketch, referential lookup, semantic learning/distillation, and jointly sufficient recovery. Each has its own accounting. A reversible alphabet translation preserves information; a quant sketch has a fidelity contract; an address resolves retained information; sufficient joint residues can recover a bounded source; learned state changes subsequent behavior. Their combination is the system being documented.

The HBP/HBI/SHA sidecars are the agent first-read artifacts. Markdown is the human explanation. No credential values or private training corpora are included. This is a source-linked technical map and assembly guide; runtime activation remains with its owning gates.

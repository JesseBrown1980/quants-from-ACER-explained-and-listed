# Reverse-gain GNN recovery and executable integrations

This recovery reconnects the registered G3 identity to its executable scorer integration and current inference-service inventory. It keeps four records distinct: PID registration, executable local integration, process visibility, and an inference receipt. The recovered source is the public BigPickle ensemble caller and gate; it is not the missing internal G3 plane implementation.

## Registered identity and source lineage

The PID office's District B registration records identify `gnn-reverse-gain` as canonical PID `04f694deccace339`, Hilbert 1046. The record describes it as the third GNN supervisor in the G1 edge-mining / G2 forward-genius / G3 reverse-gain sequence. Its registration source points to the G3 heartbeat ledger. The PID registration and District B index are the identity authority; the public scorer below is an integration implementation, not the source of that identity.

The trained-model repository documents G3 as an in-process fabric plane and explicitly excludes its standalone source from that repository. BigPickle's tracked `src/asolaria-score.mjs` provides the executable ensemble integration: it queries L0 at `:4792`, L4 at `:4793`, and fabric G1/G2/G3/G4 through `:4949/api/gnn/score`; it applies the G3 reverse-gain threshold to the composite score. The source integration has been restored as [`asolaria-score.mjs`](../asolaria-score.mjs), with its code provenance noted in the file header.

This restores the executable consumer and the public G3 gate behavior. It does not claim that the full internal G3 fabric-plane implementation source or private 47D configuration was recovered into this repository. The PII-bearing 47D example/configuration remains excluded; its generic algorithmic family must not be confused with the G3 in-process signal.

## Executable behavior

`score(pid, content, options)` hashes the PID and content into two six-feature vectors and a three-value edge feature, then queries the configured inference services. It records which results actually arrived. L0, L4, G1, G2, G3, Shannon, and the SHA baseline use their documented weights, normalized over available numeric signals. If remote services do not answer, Shannon and the digest baseline still produce a deterministic fallback score; `provenance` makes that boundary visible.

The exported `reverseGain(score)` gate requires a finite score in `[0, 1]`. It computes `reverseRisk = 1 - score`; promotion requires score at least `0.72` and reverse risk at most `0.28`. Since those cutoffs are complementary, they express the same threshold. The result labels the candidate `FORWARD_GNN_MARK_GENIUS` or `REVERSE_GAIN_MARK_MISTAKE`. A score/gate result is an observation, not a runtime authorization.

Example invocation from the repository root:

```js
import { score } from './asolaria-score.mjs';

const result = await score('04f694deccace339', 'bounded candidate text');
console.log(result.provenance, result.signals.g3, result.mark);
```

The call is opt-in: importing the module starts no server and makes no requests. Calling `score` makes bounded HTTP requests to the configured local service ports. Options can override service host/port and timeouts; `skipL0`, `skipL4`, and `skipFabricGNN` suppress those calls.

## Live service integration evidence

The read-only host8 task-manager feed on 2026-12-02 reported `gnn-oracle` on port `4792` and `gnn-gsl` on `4793` as `RUNNING`; the dashboard on `4949` and host8 read server on `5088` were also `RUNNING`. These are process/service-manager observations. No inference request was fired as part of this recovery, so there is no new live score receipt.

The host8 GNN bridge reports its own `gnn_ready=0`, no ingested frame, and no score in the earlier 2026-12-01 snapshot. That bridge is a separate integration surface from the L0/L4 service processes. Also, the exposed fabric read route lists `/api/gnn/topN`; the scorer's `/api/gnn/score` call contract is source-inspected, but its live route response was not verified in this pass. The repository now contains the runnable caller; the live G3 endpoint is still awaiting an inference receipt.

## Integration and authority boundaries

| Layer | Identity / location | What is present | What that establishes |
|---|---|---|---|
| Registered G3 entity | PID `04f694deccace339`, Hilbert 1046 | Canonical office registration and heartbeat ledger | System identity and supervisor lineage |
| G3 consumer/gate | `asolaria-score.mjs` | Executable G1–G4 + L0/L4 integration and reverse-gain threshold gate | Runnable client-side integration logic |
| L0/L4 model files | `models/*.pt`, `data/checkpoints.hbp` | Trained checkpoint bytes and hashes | Checkpoint artifacts and provenance |
| L0/L4 services | `:4792`, `:4793` | Reported RUNNING by host8 task manager | Service processes are visible; not proof of a successful request |
| Fabric G3 endpoint | `:4949/api/gnn/score` | Caller present in recovered source | Endpoint response and G3 score remain unverified until called and receipted |
| Private 47D examples | Earlier deep-wave scripts/configs | Not copied into this public repo | Sensitive per-person inputs remain outside this publication |

## Source pointers

- `data/tuple-engines.hbp`: PID/Hilbert entries for the G3, G1/G2 supervisors, GNN owner-prof, and the live host8 descriptor surface.
- `docs/04-models.md`: distinction between trained L0/L4 checkpoints and in-process G1/G2/G3/GLSM signals.
- `docs/SOURCES.md`: BigPickle scorer lineage and PID office sources.
- Public source lineage: `JesseBrown1980/bigpickle-rebuild/src/asolaria-score.mjs`.

# Live status and remaining evidence gaps

This note separates the live fabric readout from the repository’s implementation and model inventories. It is a dated HBP observation, not a broad claim about every Asolaria descendant or historical training run.

## What the live read surface reported

The separate read-only host8 task-manager feed was checked again on 2026-12-02: services `gnn-oracle` (:4792), `gnn-gsl` (:4793), dashboard (:4949), and host8 (:5088) were each reported `RUNNING`. That measures process visibility only. No scorer request was fired here, so this is not an inference receipt. The scorer implementation and distinct endpoint caveat are in [reverse-gain recovery](10-reverse-gain-recovery.md).

On 2026-12-01 the host8 HBP feed identified a Rust standard-library host at `0.2.0-phase3-scaffold` and a `gnn-dispatch-bridge` room. Its status row reported `gnn_ready=0`, `gnn_frame_ingested=0`, `gnn_score_q=0`, `omnidispatch_routed=0`, and `os_process_spawn=0`. Its parity gate reported `parity_proven=0`; the legacy Node GNN bridge was still marked `node_retired=0`. The read-only feed measures a reachable host surface and its present gate state. It does not show a live GNN inference in that host.

The five converter descriptors were read at `/fischer-converters.hbp`: `fischer-score-gate` and `stub-room-call` were `EXISTS-WIRE`; `behcs-translate`, `hookwall-classify`, and `gnn-edge-score` were `GATED`. Every descriptor reported `fire=0` and `process_launch=0`. This is a descriptor inventory, not an execution receipt.

These observations do not negate the separate included trained checkpoint files, the historically documented L0/L4 inference services, or the in-process G1/G2/G3/GLSM implementations. They identify a distinct host8 runtime and its current state. Internal descendant learning, local plane scoring, trained-checkpoint inference, external model calls, and service readiness are separate ledgers.

## Usage-derived words

The bus miner’s source contract scans bounded recent tails of inbox and outbox, extracts `verb` and `type`, counts tokens, and compares them with a supervisor keyword overlay. It emits candidates only; it does not auto-promote them. The candidate derivation is labeled `ASSUMED-from-bus-traffic` pending review. Halt-subject expansion is a separate candidate source.

No reviewed, privacy-safe candidate sidecar or owner promotion receipt was available in the checked repository/worktree during this publication pass. The materials explain the learning path but do not publish frequency-ranked operational terms as approved learned vocabulary. Raw bus corpus and sample envelope IDs remain out of the public repository. A publishable vocabulary table needs an owner-approved token/domain/count-window export and promotion status, with message bodies and identifiers removed.

## PID office and registration district

The registration district confirms the identities in [tuple-engines.hbp](../data/tuple-engines.hbp). Its canonical office records assign PROF-GNN-EDGELEVEL PID 401615a599cecc50 (Hilbert 916) as the GNN owner-prof; gnn-edge-mining, gnn-forward-genius, and gnn-reverse-gain are supervisor PIDs 9ea9b7fe220b81ce (1044), 0180da648922edb6 (1045), and 04f694deccace339 (1046). These are distinct registered system entities for the three GNN responsibilities.

The same district registers omniquant_engine_4_quants_fused (1e5636d312526153, Hilbert 1109), omniquant_engine_deeper_4_substructures (e9f43f42e5536548, 1110), and triple_quant_3d_spherical (2f9e6dc805e54174, 1193) as supervisors. PROF-MCP is the owner-prof PID 406022553b5b10bf (1384). The cross-host ability-method catalog separately registers asolaria-web (18d329907a3073c1, 1239), github-mediator (ad79e9c827585848, 992), behcs-bus (0792006975b75841, 1328), and relay-envelope-hbp (d885fef8b60c3ba4, 1498). The method catalog marks itself E0_REGISTERED_NOT_FIRED: those method PIDs establish registration and ownership scope, not that every method fired in this session or binds to a particular internal plane.

Registration source pointers: District B PID registration records dated 2026-05-29 provide the GNN and quant supervisor HBP/HBI quintets; office records dated 2026-06-09 provide PROF-MCP; ACER-CROSS-HOST-COMMS-CATALOG-2026-06-21.hbp provides the external ability-method PIDs. The office roster independently lists the same canonical GNN supervisor names and PIDs.

## Specific missing receipts

| Item | Current status | Evidence needed to close it |
|---|---|---|
| Usage-word table | `UNVERIFIED` as approved vocabulary; extraction mechanism is source-inspected | Reviewed safe candidate sidecar, window and count receipt, plus owner promotion decision |
| MCP tool to individual plane mapping | Tool surfaces and internal plane contracts are inventoried; exact per-tool adapter binding is `UNVERIFIED` | Adapter source/registration receipt from each tool owner |
| Host8 live GNN inference | `MEASURED` readout says no readiness/frame/score in this snapshot | Gated frame ingestion and score receipt, with required parity and authority checks |
| Host8 parity and legacy retirement | `MEASURED` readout says parity not proven and Node not retired | Bilateral parity receipt and owner-approved retirement record |
| Council answer to this publication request | Query was acknowledged, but no matching verdict was retrieved before the response stream became unavailable | Verdict envelope tied to request ID, including owner seats and HELM disposition |
| Bilateral publish hold | Sister-organ health endpoint timed out in this pass | Current Liris mirror status and confirmation that no push is in progress |
| Original April discovery receipt | Existing April federation alphabet wave is draft-only, not a ratified original quant realization receipt | Original dated receipt from the system owners, if that chronology claim is required |

The repository already holds the ordered 1,024-glyph mapping, nine checkpoint blobs with SHA-256 identities, and the 28-slot quant registry. Those facts do not close the separate usage vocabulary, live runtime, per-tool adapter, chronology, council, or bilateral receipts above.

## Publication discipline

All exposed MCP and host8 calls in this pass were read-only. No plane was invoked, no process was launched, and no bus traffic was mined for public terms. Keep HBP/HBI/SHA sidecars first, preserve owner and authority fields, and mark each claim `MEASURED`, `CANON`, or `UNVERIFIED` at its actual scope.

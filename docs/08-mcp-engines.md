# MCP engines and tuple flow

“MCP engine” can refer to the external Model Context Protocol server/tool surface, an Asolaria service exposed through MCP, or an internal Revolver plane that consumes a tuple. They are distinct layers. A local plane shown below is not automatically an MCP server merely because an MCP client can call a wrapper around it.

## The tuple path

```mermaid
flowchart LR
    C[MCP client or local caller] --> G[Tool/service adapter]
    G --> T[Typed HBP tuple or BPI frame]
    T --> B[Hookwall-mediated plane bus]
    B --> Q[Quant / SHA / crypto]
    B --> R[Tuple / HBI / indexer]
    B --> N[GNN / MTP / watcher]
    R --> W[White room / GULP / GC]
    N --> W
    W --> H[HBP/HBI receipt and learned catalog]
```

The Revolver conductor currently enumerates planes for HyperBEHCS ingest, carry, HRM, GULP/Super-GULP, GNN, GC, Hookwall, tuple routing, crypto, SHA, quant, minting, reflex, white room, watcher, indexer, bus, Yool and MTP. Their shared in-process interface is `bus.register(plane_id, kind, handler)` and `emit(plane_id, kind, tuple)`. The bus emits HBPv1 routing/audit rows; individual planes encode their typed results as BPI frames such as `QNT`, `TPL`, `IDX`, `HBI` or `CMP`.

## What each tuple-facing engine does

| Engine/plane | Tuple input | Output / purpose |
|---|---|---|
| Bus / conductor | `{plane_id, kind, tuple}` | Hookwall-mediated PID dispatch, HBPv1 audit row and handler result |
| Quant | `envelope` plus `mode` (`triple`, `polar`, `turbo`, `jl`) | BPI `QNT` frame containing packed code hex, algorithm tag, room ID and relevant envelope fingerprints |
| Tuple router | `port_port`, `payload_sha16` | BPI `TPL` frame with outer/inner ports, slot, payload tag and quant fields |
| HyperBEHCS ingest | `room_id`, Brown-Hilbert PID, lane, rotation epoch, fingerprint | BPI `HBI` frame plus Polar/Turbo/JL/Triple, evidence and authority fields |
| Indexer | `key`, `payload` | Stores lookup entry; emits BPI `IDX` with key digest, payload digest, time, JL tag and authority bits |
| SHA | declared bytes/fields and scope | Content-digest receipt; it supplies identity/integrity checks, not a reversible codec |
| Crypto | payload/signer or signed frame/original payload | Sign/verify receipt according to configured signing authority |
| GNN edge mining | source/destination PID, edge and envelope context | Edge score/quant frame used for candidate ranking |
| Forward-genius | candidate `envs` and options | Ranked forward paths and confidence fields |
| Reverse-gain | candidate envelope/signals | Reverse score/sign/glyph observation for possible error/deception patterns |
| GLSM | prior state plus edge/path/reverse signals | State transition; mistake state can invoke the Fischer block gate |
| MTP | prompt/options or spherical codes/options | Geometric observer tokens and quant summary |
| Watcher | candidate and evidence state | Cross-view consistency observations and hold/release inputs |
| White room | reviewed candidate, source, model/watch state | Review/retention outcome; potential learned-cube/catalog update |
| GULP / Super-GULP / GC | room and bounded batch/retention parameters | Aggregate, compact, retain or collect state under its policy |
| Minting / PID | entity name, salt, room index | Stable PID or room PID for routing/address records |
| HRM / Yool / Reflex | prompt/tuple/options, previous context as defined by plane | Planning, carry/recurrence, or response/reflex result within their local contract |

Each row is an implementation-level interface description from `packages/revolver-10k/src/planes`. It does not certify all planes are currently deployed or that a caller's MCP wrapper exposes every operation.

## External MCP servers

The session-visible tool names and their server groupings are inventoried in [`tuple-engines.hbp`](../data/tuple-engines.hbp).
That inventory stops at the MCP surface: an exposed tool does not establish that its adapter dispatches to a particular
internal plane. The exact per-tool-to-plane registration remains `UNVERIFIED` pending owner adapter receipts.

The session-visible tool names and their server groupings are inventoried in [`tuple-engines.hbp`](../data/tuple-engines.hbp).
That inventory deliberately stops at the MCP surface: an exposed tool is not evidence that its adapter dispatches to a
particular internal plane. The exact per-tool-to-plane registration remains `UNVERIFIED` pending owner adapter receipts.

The actual MCP layer is a tool-definition and transport layer around capabilities. The Asolaria session has distinct fabric, on-metal, web, GitHub and other connected servers. Fabric tools provide council, supervisor roster and tuple/HBP views; on-metal tools provide bounded read paths and host/kernel probes; web tools render or inspect web surfaces. The external MCP client sends a structured tool call; the selected server returns a result. If the adapter carries an Asolaria event onward, it can translate that event into the HBP/BPI tuple path above.

To bind a particular live MCP tool name to an internal plane, record the adapter mapping at that tool's owner. The current read-only host8 `fischer-converters` surface identifies converter descriptors for score gate, stub-room call, BEHCS translate, Hookwall classify and GNN edge score. It explicitly reports `fire=0`, `process_launch=0`; translator, classifier and score routes are gated descriptors. Therefore the descriptor list documents tuple-compatible intended consumers and routing, not proof those actions were executed in this session.

## Why the engines are useful together

The live host8 readout and current gate limits are recorded separately in [live status and gaps](09-live-status-and-gaps.md).

The live host8 readout and current gate limits are recorded separately in [live status and gaps](09-live-status-and-gaps.md).

Quant produces compact feature views; SHA identifies bytes; HBI/IDX locates an object; PID and port tuples route it; GNN/MTP/watcher planes add candidate observations; Hookwall, GLSM and Fischer enforce decision gates; WhiteRoom/GULP/GC manage review and retained state. Those operations can all refer to the same source/tuple digests while carrying different payloads. An `authority_quant` bit vector is context, a SHA digest is integrity identity, a PID is an address, and a model score is an observation. None substitutes for the others.

For a new engine, its tuple contract needs a versioned frame name, field order and types, required/optional fields, size/encoding, source identity fields, output/result frame, failure behavior, authority gate and owner. JSON may be used by an MCP compatibility adapter, while the internal hot path remains HBP/BPI tuple rows and SHA/HBI pointers.

# How the machinery connects

## Discovery context → vector → quant view

The May Revolver adapter fixes the metadata order before invoking any operator:

```text
[room_id, port_outer, port_inner, elapsed_ms,
 stdout_len, ok, ts_ms, job_seq]
```

It fans that vector out to four independent functions: seeded JL projection, Turbo range coding, Polar pair coding, and spherical Triple coding. The functions do not call one another. The adapter attaches their fingerprints and the separate proof and authority fields to the envelope. The May names therefore describe a parallel set of views over the same input.

The quant bus's stable envelope fields are `polar_quant`, `turbo_quant`, `js_quant`, `triple_quant`, `evidence_quant`, and `authority_quant`. On an explicit `gnn_trio=true` call after warm-up it can add `gnn_edge_quant`, `gnn_forward_quant`, `gnn_reverse_quant`, and `glsm_state`. An MTP producer may add an `mtp_quant` digest of its tokens. Missing data defaults closed to empty values. Fingerprints identify a view; they are not a substitute for its values or for the source digest.

```mermaid
flowchart LR
    V[Fixed-order numeric vector] --> JL[Seeded sparse JL]
    V --> TU[Uniform Turbo]
    V --> PO[Polar pairs]
    V --> TR[Spherical triples]
    JL --> E[Shared envelope]
    TU --> E
    PO --> E
    TR --> E
    P[Proof chain] --> E
    A[Authority fields] --> E
    E --> B[HBP / consumer planes]
```

The May `quant8` benchmark is a related but different route. It count-sketches a large numeric stream into 1,024 coordinates, derives its eight views, and serializes a fixed 3,200-byte tail. The June combined engine imports that implementation along with the Zeta classifier, QUANT4 address route, Brown-Hilbert index binder, PID registrar, Omni score/flywheel and bounded GULP loop. Optional Falcon core/process modules skip cleanly when not configured. The combined entry point documents real, logical, and both modes; its source contains a local bounded self-test path and held-safe behavior for larger staged work.

## The 28 slots as a composition

Slots 1–8 are the Quant8 numeric head. Slots 9–12 are the separate May four-function metadata bundle. Slots 13–20 carry bytes, symbols, tuple rows, index handles, and higher-dimensional selectors. Slot 21 binds a feature tuple to a cube and source. Slots 22–24 describe lookup, modular recovery, and projected views. Slots 25–28 observe and distill work into reusable glyphs, shard cubes, verdict state, and persistent learned catalogs.

At one level `R_L → Q_L → Address_L → Watch_L`. Between levels, decode the current form and encode the next: `T(i→j)=E_j∘D_i`. A 3,200-byte tuple contains 25,600 bits and transcodes into 2,560 10-bit BEHCS-1024 IDs. That is an exact representation change only when the versioned symbol mapping, packing, source length, and padding are retained. It does not reduce the information in that tuple.

## Address, observe, recover

The combined implementation attaches classification and registration to quant output. The Q-Prism absorption contract binds a `handle8` node identity, tuple digest, source digest, room, target PID, port, domain, tier, executor, signgate and runtime fields into a cube row. Its 60D selector is routing metadata. Raw bodies can remain in their authoritative store and be referenced by digest; the row tells a consumer where the representation belongs and which path may handle it.

Path 1 selects a retained body, then checks its full digest and length. Path 2 combines pairwise-coprime modular shadows with the Chinese remainder theorem. For `M=∏m_i`, residues `r_i`, `M_i=M/m_i`, and `u_i=M_i⁻¹ mod m_i`, reconstruct `x=(Σr_iM_iu_i) mod M`. The modulus product must cover the source interval. A source digest, reprojections and all declared shells/shadows are checked before output. Pixel, shell and cylinder routes contribute observations and can be individually many-to-one while a sufficient joint set is injective over a bounded source range.

Forward and reverse-gain scores are candidate-ranking and error-observation signals. They do not establish exact recovery. The exact inverse/reprojection gates own that result. Hookwall, MTP, OmniShannon, GULP, white-room and Fischer state logic can observe, retain, hold, promote or block according to their own contracts.

## Learning changes the next pass

The work loop feeds reviewed observations back into model-local cubes and catalogs:

```text
batch + current catalog
  → features and quant views
  → address / candidate / recovery
  → GNN and watcher observations
  → white-room review and GULP retention decision
  → merge learned cube/catalog state
  → next batch sees updated state
```

This system has distinct ledgers for exposure, learned context-to-symbol relations, recurrent state transitions, upward lineage and external model calls. Descendant-cube learning is internal model-local learning; external provider calls are a separate count. A zero in one ledger does not erase another.

## Recursive Omnibit floors

The later codec composes `ORIGINAL → F64 → F256 → F1024 → F4096`. Each level holds its representation and 40 deterministic reversible coordinate transforms: eight R/N/Q views, twelve TRI rotations and twenty PI-20 finite lenses. The floor's Omega commitment is included as the next floor's seed. Decode reverses the nesting and checks each restored length and SHA-256. The commitment does not replace decoder, model, catalog or residual bytes in archive accounting. This codec lineage extends the earlier tuple stack; it does not retroactively change the 3,200-byte tuple's schema.

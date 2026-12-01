# Quant catalog and formulas

Source IDs resolve in [SOURCES](SOURCES.md). The registry is the July 13 normalization of 28 public slots. It does not date their original realization to July, or assert that these exhaust every local variant.

## The 28 slots

| # | Name / stable ID suffix | Input → output | Contract / source |
|---:|---|---|---|
| 1 | JL count-sketch / COUNT-SKETCH-1024 | Numeric sequence → 1,024 signed buckets | Numerical sketch; S01 |
| 2 | Turbo / MAXABS-INT8 | Normalized projection → signed int8 | Numerical sketch; S01 |
| 3 | Polar / SIGN-BITSET | Projection signs → 128 bytes | Numerical sketch; S01 |
| 4 | Zeta / LOGMAG4 | Normalized magnitudes → logarithmic buckets | Numerical sketch; S01 |
| 5 | Triple / TERNARY | Normalized values → −1, 0, +1 | Numerical sketch; S01 |
| 6 | Quadruple / 2BIT | Normalized values → four classes | Numerical sketch; S01 |
| 7 | JS / HIST256 | Int8 quant codes → 256-bin histogram | Numerical sketch; S01 |
| 8 | von-Mangoldt lane / PRIMEPOWER-ACC | Active bucket positions → prime-power class sum | Numerical sketch; S01 |
| 9 | JL / ACHLIOPTAS-SEEDED | Unit-normalized vector → sparse seeded projection | Numerical sketch; S02 |
| 10 | Turbo / MINMAX-U8 | Numeric vector → uniform codes plus range/scale | Numerical sketch; S02 |
| 11 | Polar / RTHETA | Coordinate pairs → radius and angle codes | Numerical sketch; S02 |
| 12 | Triple / SPHERICAL | Coordinate triples → radius, theta, phi codes | Numerical sketch; S02 |
| 13 | Binary bytes | Content → framed byte sequence | Exact representation |
| 14 | Hex | Bytes → hexadecimal digits | Exact representation |
| 15 | HBP | Typed fields → framed tuple rows/packets | Exact within the declared schema |
| 16 | HBI | Object/row identity → index and extent | Referential lookup |
| 17 | BEHCS-64 | Bit stream → 6-bit symbol IDs | Exact with codebook, length and padding |
| 18 | BEHCS-256 | Bit stream → 8-bit symbol IDs | Exact with codebook and framing |
| 19 | BEHCS-1024 | Bit stream → 10-bit symbol IDs | Exact with codebook, length and padding |
| 20 | HyperBEHCS-60D | Represented content → multidimensional selectors | Exact representation plus lookup; not 60 raw payload bits |
| 21 | Canonical 3,200-byte cube tuple | Feature window → tuple + source/cube bindings | Sketch plus retained source; S05 |
| 22 | Path 1 content addressing | Coordinate/digest → retained body | Referential recovery |
| 23 | Path 2 CRT multicylinder | Sufficient modular shadows → bounded integer/source | Jointly sufficient exact recovery |
| 24 | Pixel/shell/cylinder projections | Source geometry → views and consistency checks | Individual projection and joint recovery contracts |
| 25 | Word-glyph/bucket vector | Text/interaction → catalog glyph and feature vector | Semantic distillation plus lookup |
| 26 | Shard quant cube | Shard features → composed descriptors | Semantic distillation plus sketch |
| 27 | Tensor/OmniShannon collapse | Signals/tensor relations → retained verdict dimensions | Semantic distillation |
| 28 | White-room/GULP/cube mint | Reviewed work → persistent reusable cube/catalog state | Learning and semantic distillation |

The last four have source-owned algorithms and state, not a universal scalar quantizer. Their structural equations below describe interfaces rather than inventing one implementation for every owner.

## Slots 1–8: the Quant8 benchmark head

Let the input be the numeric sequence `x[i]`, and `D = 1024`. S01 uses JavaScript Number multiplication followed by unsigned 32-bit coercion:

```text
h_i = (i * 2654435761) >>> 0
b_i = h_i & 1023
s_i = -1 if h_i has bit 31 set, otherwise +1
p_j = sum(s_i * x_i for i with b_i = j)
m   = max(1e-12, max_j(abs(p_j)))
v_j = p_j / m
```

This specifies the actual implementation, including Number precision at large indices. Replacing the multiply with an arbitrary integer hash is a version change and needs parity tests. The benchmark describes itself as doctrine-faithful, with a different binding from the live per-PID scalar route; its fidelity sweep is not established by its timing results.

| Slot | Exact operation in this source |
|---:|---|
| 2 | `q_j = Math.round(127*v_j)`, stored in signed int8 |
| 3 | Bit `j & 7` of byte `j >> 3` is set iff `v_j < 0` |
| 4 | `z_j = 15` if `abs(v_j) < 1e-9`; otherwise `min(15, trunc(-log2(abs(v_j))))` |
| 5 | `t_j = +1` if `v_j > .33`, `−1` if `v_j < −.33`, otherwise `0` |
| 6 | `c_j = 3` if `v_j > .5`; else `2` if `v_j > 0`; else `1` if `v_j > −.5`; else `0` |
| 7 | Increment `hist[(q_j+128) & 255]` for every coordinate |
| 8 | Sum `PPOW[j]` over positions with `q_j != 0` |

`PPOW[j]` is zero for non-prime-powers and for 0/1; one for primes; `k+1` for `j=p^k`, `k=2,3`; five for `k>3`. This is the source's **prime-power class accumulator**. The classical von Mangoldt function is `Λ(n)=ln(p)` for `n=p^k`, zero otherwise; the accumulator does not compute that logarithm. Likewise, the JS histogram here does not itself calculate Jensen–Shannon divergence.

The serialized tuple is `turbo || signs || zeta || hist`:

| Extent, bytes | Component | Bytes |
|---|---|---:|
| `[0,1024)` | 1,024 signed int8 Turbo codes | 1,024 |
| `[1024,1152)` | 1,024 sign bits | 128 |
| `[1152,2176)` | 1,024 log-magnitude bucket bytes | 1,024 |
| `[2176,3200)` | 256 unsigned 32-bit histogram counters | 1,024 |

The original `tupleBuffer` copies typed-array backing bytes, so the histogram uses host byte order. Cross-platform serialization must declare/pin it and compare bytes. Triple, Quadruple, `vmAcc`, and `scale` are returned by `quant8()` but **not stored in those 3,200 bytes**. Scale-dependent dot estimation therefore needs the returned scale or additional framing:

`dotQ(a,b) = (sum_j qA_j*qB_j) * scaleA*scaleB / 16129`.

The 3,200-byte layout is an original quant tail and a later cube input. It is not the final recursive archive format.

## Slots 9–12: the May vector engine

S02 contains four separate functions. The adapter supplies the same vector to each; this is a fan-out. Bits default to 8 and are clamped to 1…24. Let `L=2^bits−1`; preserve source dimension, metadata rounding, trailing zero-padding, and the engine version.

**9 — sparse JL.** First normalize `u=x/||x||₂` (all-zero remains zero). For target dimension `k`, use `A[r,c]` in `{sqrt(3), -sqrt(3), 0}`, selected by `parseInt(SHA256(seed|r|c)[0:12],16) mod 6`: buckets 0 and 1 select the two nonzero signs; the remaining four select zero. Then

`y_r = round12(sum_c A[r,c]*u_c / sqrt(k))`.

The default `k` is `ceil(2*sqrt(n || 1))`, clamped to 1…4096. The adapter seed is `revolver-10k`. A JL name does not by itself certify a distortion bound for a particular finite input set.

**10 — uniform Turbo.** `a=min(x)`, `b=max(x)`, `Δ=(b−a)/L` and `q_i=clip(round((x_i−a)/Δ),0,L)`. Constant vectors use scale 1 and code 0. Decode approximately as `a+q_iΔ`. The actual stored metadata is rounded to 12 decimal places, which must be included in any error test.

**11 — pair Polar.** For `(x,y)`, `r=sqrt(x²+y²)` and `θ=atan2(y,x) mod 2π`. With `R` the configured or observed maximum radius, quantize `r` with `R/L` and angle with `2π/L`. Missing final y is zero; retain original dimension. Reconstruction uses `x≈r cos θ`, `y≈r sin θ`.

**12 — spherical Triple.** For `(x,y,z)`, use

`r=sqrt(x²+y²+z²)`, `θ=acos(clamp(z/r,−1,1))`, `φ=atan2(y,x) mod 2π`.

At `r=0`, theta is 0. Quantize with `R/L`, `π/L`, and `2π/L`. Restore approximately by

`x=r sinθ cosφ`, `y=r sinθ sinφ`, `z=r cosθ`, then trim to original dimension.

The adapter's compact packer converts codes to `Uint8Array`. That packing is valid for its default 8-bit codes; selecting more bits requires the width-aware core packet path. JL is a projection array, not a code array; the bus hashes its Float32 representation separately.

## Slots 13–24: representation, location and recovery

For a framed alphabet of `2^b` symbols, `N` bytes need `ceil(8N/b)` IDs before the framing overhead. Retain `N`, bit order, padding count, codebook/version and symbol-ID mapping. Four 10-bit IDs correspond to five bytes. Thus a 3,200-byte tuple corresponds to 2,560 BEHCS-1024 IDs with no remainder. UTF-8 glyph display bytes are not the same measurement as compact symbol-ID bits.

If `E_i` and `D_i` are inverse encoders/decoders, the translator is

`T(i→j)=E_j∘D_i`, with `T(j→i)∘T(i→j)=id` on the common framed domain.

HBI adds location: `lookup(index,key) → (body,offset,length)`. Path 1 succeeds when the selected retained body passes its authoritative digest and length checks. A short handle selects; full source identity still needs its declared collision and verification policy.

For Path 2, choose pairwise coprime moduli `m_i`, residues `r_i=x mod m_i`, product `M=∏m_i`, `M_i=M/m_i`, and `u_i=M_i⁻¹ mod m_i`. Then

`x=(Σ r_i M_i u_i) mod M`.

Recovery is unique for the declared source interval when that interval is covered by `M`. For an arbitrary unsigned B-bit source block, `M≥2^B` is sufficient. Retain block width, leading-zero framing, moduli or their derivation rule, and checks. Reprojection, shell/frequency checks and source digests gate emission. A trained score can propose a candidate; exact arithmetic and checks own acceptance.

Pixel/shell/cylinder families must retain their individual view definitions and joint-capacity argument. A cylinder, perspective, dimension, level, agent population and alphabet cardinality are different axes.

## Slots 25–28 and recursive composition

Structural interface: `f=Features(batch,catalog)`, `q=QuantStack(f,catalog)`, `w=Watch(q,source,state)`, and

`C[t+1]=Merge(C[t],WhiteRoom(w,q,batch))`.

The updated cubes/catalogs feed the next pass. This equation does not replace each owner's concrete model, codebook or update rule. For recursive floors, `A_l=Encode_l(A_(l−1),state_l,seed_l)` and `seed_(l+1)=Omega_l`; decode in reverse, checking each restored length/digest. The charged seed is not a substitute for model or residual bytes.

Accounting: `SystemRatio = cumulative_source_bytes / (catalogs+cubes+residuals+retained_bodies+indexes+receipts+other_required_state)`. Tail operation gain compares an operation on raw data with its operation on the fixed tuple; end-to-end gain also includes encoding, validation, storage and lookup costs.

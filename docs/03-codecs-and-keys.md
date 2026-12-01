# Alphabets, codecs, keys, and state

“Key” names several different objects in these sources. Their roles and byte costs stay separate.

## Alphabets and symbol codecs

BEHCS-64, BEHCS-256 and BEHCS-1024 denote symbol spaces of size 64, 256 and 1,024. Their packed widths are 6, 8 and 10 bits per symbol. HyperBEHCS-60D contributes a 60-coordinate selector space whose axes route or describe a row; it is not a single 60-bit payload alphabet. The extended alphabet record names 1,024 glyphs and carries a block/index mapping. A decoder therefore needs the exact alphabet edition, symbol-ID order, normalization, framing, source length and padding. Glyph UTF-8 rendering bytes must not be silently counted as packed code IDs.

Q-Prism documents `3,200 × 8 = 2,560 × 10`; four 10-bit symbols pack into five bytes. This is an exact bijection at the declared framing boundary. It preserves the tuple and does not compress it below its entropy.

The later Omega operator catalog is another namespace: each floor advertises 40 operator IDs. Its 8 R/N/Q transforms are reversible views; 12 TRI directions rotate chunks; 20 PI-20 directions gather/scatter within bounded chunks according to finite icosahedral face order. Operators carry IDs and their inverses. Decoder rejects an ID outside the catalog. These transform names do not redefine the BEHCS alphabets.

Earlier RIME material also records the fixed 27-value ordered carrier over `-, ., +`. That is a separate three-trit coordinate alphabet; it does not replace the 64/256/1024 symbol tables or the 60D selector.

## Identity and content keys

| Key / handle | Source-defined role | What it does not establish alone |
|---|---|---|
| SHA-256 source digest | Verifies exact source/body bytes | A retrieval location or access grant |
| `handle8` | FNV-1a-64 graph node primary key in Q-Prism/graphify contract | Collision-free identity outside that declared graph namespace |
| `source8`, `tuple8` | First eight SHA-256 bytes for content/provenance handles | Full digest verification; keep the full digest for checking |
| PID | Deterministically minted/registered agent identity and type/sector address | Content checksum or cryptographic authorization |
| HBI entry | Locates a stored record/body and extent | Preservation of the body if its store is absent |
| Quant fingerprint `sha16` | Compact content tag over a quant view | Inverse data or proof that the source is unchanged |
| Brown-Hilbert / 60D selector | Organizes and routes a coordinate through dimensions/axes | A secret cryptographic key or a complete source body |
| Omega floor commitment | Binds a floor's declared state into the next seed | A replacement for the required decoder/model/catalog bytes |

An address points; the backing body, codebook, framing and verification rules remain part of the complete recovery cost. Distinguish FNV node identity from SHA content identity. Preserve both the tuple and source hashes where both are needed.

## Cryptographic and authority fields

SHA-256 is used for content integrity and digests. A 16-hex-character SHA prefix is only a compact tag and has 64 bits of displayed digest, so the full digest is the stronger verification record. A signed council envelope uses its declared signing key ID and signature to attest the signed payload; a signature key is not the same thing as a codec's codebook or a PID. Public documentation may identify algorithms and public verification keys, never copy secret signing material.

The May authority vector has a fixed 16-position bit order: operator, named collaborating/model agents and fabric slots. The exact names/order are in `quant-bus.mjs`. It records asserted authority context in an envelope. It is not a cryptographic signature and must not be treated as one.

HBP is the typed row/packet form used on the hot path; HBI indexes those records and their locations; SHA/hex sidecars support integrity and lookup; JSON remains a compatibility/report representation. A self-contained decoder must declare its HBP/HBI schema edition and the hash/signature algorithms it checks.

## Information that must travel or be deterministically available

An exact decode needs: codebook/version; packed ID width and bit order; source length; padding; quant or transform ID; operator parameters and seed; tuple field order/types/endian; retained source or sufficient reconstruction shadows; any learned state used for prediction; and source/checkpoint/catalog hashes. For adaptive coding, a decoder must receive state or regenerate it from charged prior symbols using the same versioned update rule. Side information is part of archive cost.

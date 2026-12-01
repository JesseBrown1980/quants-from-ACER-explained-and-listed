# Alphabets, glyph IDs, and words learned through system use

There are two related but different language stores: a fixed symbol codebook for encoding, and usage-derived operational vocabulary for recognizing work and routing it to supervisors. A word appearing in a codebook does not mean the system learned that word from usage.

## The actual fixed 1,024-symbol alphabet

The `IX-700-EXTENDED` alphabet has 1,024 ordered glyphs, identified by codepoint/index `0..1023`. Its origin record says 256 base glyph IDs are preserved and 768 more are added. The complete ordered glyph array is included as [`alphabet-1024.json`](../alphabet-1024.json); `C:/HyperBEHCS/store/alphabet-1024.hbp` records the 41 category blocks and source/hash pointers. The included JSON is 18,947 bytes with SHA-256 `d23028c8f62a5e90bebb6f563569ee4d60d5607b87d56fe987f282a96d1f3cc3`.

The first 256 include digits, lowercase and uppercase Latin, printable ASCII symbols, Greek, suits, geometry, arrows, math, currency/music, dingbats, box drawing, trigrams, circled values and bracket forms. The remaining blocks include Cyrillic, Hebrew, Arabic, Japanese kana, Devanagari, Thai, CJK basics, astrology, chess/cards, braille, block elements, extended mathematical/geometric/arrow symbols, astronomical and alchemical signs, Yijing hexagrams, dominoes and reserved values. The authoritative identity remains the numeric codepoint, not a rendered font shape.

For every byte value `b`, the frozen base embedding preserves `glyph[b]` byte-identically. The 1,024-symbol extension uses 10-bit IDs; four IDs pack into five bytes. The published JSON's `canonical_width=6` field disagrees with its own `packing_note` and the 10-bit arithmetic (`log₂(1024)=10`). Treat the numeric base, 10-bit packing and HBP record as the operative values; retain this metadata discrepancy for owner correction rather than propagating “6-bit alphabet.” A symbol ID needs the exact alphabet edition and length/padding to decode.

## Other fixed carriers

BEHCS-64/256/1024 describe symbol cardinalities and 6/8/10-bit packed widths. The RIME width-three carrier has exactly 27 ordered values over `-, ., +`; it is a fixed ternary state space. Neither these codebooks nor the 60D HyperBEHCS selector are the learned word vocabulary. The 60D selector coordinates content and routing; it does not turn arbitrary usage text into a trained glyph.

## Operational words extracted from actual use

The usage-corpus miner is `C:/Users/acer/Asolaria/tools/behcs/keyword-corpus-miner-from-bus.mjs`. Its documented input is the recent tail (default 2,000 lines) of real bus inbox/outbox envelopes. It parses each envelope, extracts the `verb` and `type` values, counts occurrences, buckets tokens into operational domains, and compares them with the existing supervisor-concerns overlay. It reports new candidates; it explicitly does **not** auto-apply them. Before promotion, derivation is tagged `ASSUMED-from-bus-traffic`.

The overlay stores per-supervisor `derived_voteKeywords[]` and `derived_domains[]`. At council-query time, that learned/curated vocabulary helps select the seats whose scope matches the request. A separate halt-expansion script learns candidate terms from zero-vote query subjects and can add them to an overlay; that source is tagged `ASSUMED-from-halt-mining` until promoted. These are real usage-derived vocabulary mechanisms, not a claim that the miner trains a neural language model or rewrites the fixed 1,024 glyph table.

The runtime corpus file is intentionally local (`data/behcs/inbox.ndjson`, `outbox.ndjson`, and the supervisor overlay). It is not copied into this public repository: it may contain operational messages, IDs, and private work text. The safe public artifact should contain the approved lexical rows only after review, with provenance counts and source-window boundaries and without raw envelope bodies. The miner preserves `verb`, `type`, frequency and a sample envelope ID in its candidate report; public promotion should remove the sample ID and body references, retaining only approved token, domain, count scope and derivation status.

## How words, glyphs and tuples meet

Publication status (2026-12-01): the mechanism is source-inspected, but this checkout contains no reviewed safe candidate
sidecar or owner promotion receipt. This guide explains usage-derived vocabulary without inventing a ranked list of words.

Publication status (2026-12-01): the mechanism is source-inspected, but this checkout contains no reviewed safe candidate
sidecar or owner promotion receipt. This guide explains usage-derived vocabulary without inventing a ranked list of words.

Operational envelope terms (`verb`, `type`) describe actions and event kinds. Supervisor vocabulary maps those terms to domains. The council chooses matching supervisors. HBP tuple rows carry the selected verb/type and routing/evidence fields. The 1,024-symbol codebook can then represent the characters/symbol IDs in a framed payload, while HBI/PID/60D fields address the record and its destination. The learned vocabulary changes matching/routing; the codebook maps symbol IDs; they are different layers.

| Layer | Learns from | Stored form | Changes |
|---|---|---|---|
| Fixed alphabet | Versioned alphabet design | Ordered 1,024 glyph → ID table | Encoding/decoding mapping |
| Bus vocabulary candidates | Actual inbox/outbox `verb` and `type` use | Frequency-counted token/domain candidates | Candidate supervisor keyword coverage |
| Halt vocabulary candidates | Zero-vote council query subjects | Tokenized subject terms grouped by domain | Candidate routing coverage |
| Curated overlay | Operator/reviewer promotion | Per-supervisor keywords and domains | Which seats match a future query |
| Descendant-cube model learning | Exposures and local contexts per descendant | Model-local context-to-symbol relation and recurrent state ledgers | Future model behavior within that descendant |

Do not flatten these ledgers: exposure count, learned context-to-symbol relations, recurrent transitions, upward lineage links, external model calls, bus token frequencies and supervisor keyword promotion describe distinct events.

# The skitterer and matriarch decisions move to ABI v2 (WASM-HOST H13)

opus-wasm-core's share of H13; no release here, the shard ships with the
cutover (H19).

- sdk 0.9.18. `sunscar.skitterer.decision` and
  `sunscar.matriarch.decision` are '2.0' rows; their AssemblyScript is
  unchanged.
- `test/skitterer-pack.test.ts` ran the pack through the v1
  `DecisionModule`; it now runs it through the host the row declares.
- `test/script-abi.test.ts` (R2-09) compiles each row from its source
  under '1.0' and '2.0' and admits both.
- The hero is captured again: the built content moved.
- Proof: engine script-parity (H23) and script-abi-census on a local
  pin; sunscar-dunes' census is empty. Every test passes on v2.

- sdk 0.9.19 (tag fd011816; format 0.87.1, engine 0.1.124), lane
  opus-wasm-shards, from core's pushed 4c185a8. `wildshard upgrade`
  passes check. After `pnpm build:shards`, test:shards passes (45 of
  45). The census over `out/sunscar-dunes` finds nothing. On a local
  engine candidate pin (never committed), the census drops the
  matriarch and skitterer decision lines. The hero was recaptured,
  because the sdk's look moved.

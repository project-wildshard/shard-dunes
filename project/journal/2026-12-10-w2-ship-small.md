# Wave 2 small shards: Dunes (lane w2-ship-small)

- sdk 0.10.8 (format 0.110.0, engine 0.1.138): `wildshard upgrade 0.10.8`, check pass, no codemods.
- `debug` switch ON (HA21): the client plan drops `debug.expose`. Tick-equal on installed engine 0.1.138 (tape + 1200 walk ticks, 14 bodies).
- `respawn` switch (HA29) built and proven, left OFF. `generators/rows/matriarchEncounter.ts` `signalPosts()` writes the
  `start` and `sunscar.matriarch.respawn` posts as `world/waypoints`; with the switch the encounter row drops `respawn`.
  Proof (installed engine 0.1.138, `ha-port-compare.mjs`, proof tape + 1200 walk ticks, 14 bodies): player, bodies and
  events equal every tick. But `wildshard check` refuses it: its report world calls `postedEncounters(shard)` with no
  sections (engine `runtimeCreatures.ts:212`; `checkShardfile`'s `validate` is given sections but the call ignores them), so
  it throws "names no respawn and no world/waypoints respawn post names it". An engine gap, not changed here.
- HA6/HA7 (painted clock + light) and HA9 (dusk weather) are not ported: the painted light's `sunscar` GLSL prefix and
  `SUNSCAR_NO_RIM` are baked into `src/static/programs/sunscar-dunes.json`, which a port must rebuild (then frame-prove).
- Hero recaptured with the flip.

## small-looks (HOST-AUDIT build, 2026-12-10)

- `look` switch (HA6, HA7) built, proven, ON: `look/painted` drops `look.clock` and `look.light`; the clock is a
  `world/days` row (`mode: fixed`, azimuth 250 written -110) and the light the `look/look` style's `painted` preset, both
  byte-equal to what format's `ha6-day-sky` and `ha7-look-style` repairs write from the old section. The GLSL names move
  from `sunscar*` to the engine's `painter*`; no Dunes material defines `SUNSCAR_NO_RIM` (props opt out by
  `materialOptOut`), so the rename is pixel-free. Frame proof (dev pages, engine 0.1.138, 5 fixed cameras x live, midday,
  night): off vs look mean |d| <= 0.21/255, pixels off by > 24 <= 0.40 %, all on moving creatures and player tags; the
  same build shot twice gives <= 0.13 and 0.27 %. Board and numbers: `project/proofs/2026-12-10-ha6-ha7-look/`.
- `src/static/programs/sunscar-dunes.json` keeps the old `sunscar*` sources: it is the draft's warm list only, and
  `wildshard prepare` (the publish workflow) records the served build's programs over it at upload.
- `weather` switch (HA9) built, OFF: a plain `world/weather` row whose climate is byte-equal to the
  `ha9-weather-climate` repair's, the `weather.fields` feature and the captures' `settle` steps dropped. Not equal in a
  browser: over the beat (the seven flags raised one by one on a dev page, 12 s apart) the old field eases 0 to 1 and
  the key light 1.85 to 1.11, the port's stays at 0 and 1.85. The dev raise sets the lone player's quest book, and the
  native climate's quest holds read the world's flags (`climateHostCondition`): an engine gap, see meta Z-OTHERS.
- 0.0.15: version up, hero recaptured with the flip.

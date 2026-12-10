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

# HOST-AUDIT: `debug.expose` off the page, behind switch `debug` (lane w2-small)

The client plan's last feature row was `debug.expose` (name `sunscar`). Format deprecates it (`debug.handle`, HA21 S52):
the engine's dev tools expose a running world, so a shard has nothing to say. Here `generators/haPorts.ts` (the Driftwood
pattern, `WS_HA_PORTS=debug`) drops the row. Off, the build is the shipped one byte for byte.

Dunes' other deprecations are not ports yet, and the reasons are in the plan's `support/host-audit/Z-OTHERS.md`:
`combat.encounter-respawn` needs format and engine first (the encounter's `respawn` is still required by format 0.109
and read by engine's `phases.ts`; nothing reads the waypoint post), `look.painted-*` and `weather.eased-fields` wait on
readers, `items.icon-names` (`sword`) has no atlas.

Proof (installed @wildshard/engine 0.1.134, the pinned sdk 0.10.5's, `src/scripts/ha-port-compare.mjs`): the `debug`
build differs from the off build only in `client/plan` and `server/plan` (one feature row fewer) and the source-hash
stamps (`shard.json`, `validation.json`). The proof tape plus 1200 walk ticks, 14 bodies and the player: equal every
tick, no blows either side. With the switch on `wildshard check` says `hero-stale` (the plan is in the hero's content
hash), so the flip is: add `debug` to `ON`, capture the hero, upload.

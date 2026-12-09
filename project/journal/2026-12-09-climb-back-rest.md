# The durable-ledger climb-back waits at the tower foot

HOST-AUDIT, lane ha-sdk. On sdk 0.10.2 (engine 0.1.130) ring-2-cook went red at 440a1cf: the Signal Ledger's
durable-restore test stopped with "Tape route stuck climb-back".

The restore isn't the cause. The same play-on fails with no restore at all. On 0.1.130 the Matriarch fight takes 6963
ticks, not 7428. That's most likely HA29: a fight's retry now settles on open ground. So the world after the fight is a
different one, and the basin's sand skitterers follow the player back to the tower. After the old 30-tick rest at the
foot, three of them crowd the first steps. They shove the player off the open side of the stair, and the player ends up
stuck below the deck at (8.7, -73.9). With a rest of 120, 300 or 600 ticks the stair is clear and the whole play-on
passes. I took 300 (ten seconds).

The test still proves the same thing: nothing files or pays twice after a restore. Only the wait before the climb is
longer.

## A new hero for the prod upload

This hero isn't curated, so every version needs a fresh capture (FR-A5). Without one the upload of 0.0.11 would be
refused. I captured it again from `wildshard dev .` with `wildshard hero . --base`: the signal tower on its dune at
dusk.

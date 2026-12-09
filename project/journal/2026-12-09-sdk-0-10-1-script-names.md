# sdk 0.10.1: the format's version-neutral script names

HOST-AUDIT HA27, lane ha-sdk. sdk 0.10.1 pins shard-format 0.91.0, which renamed the script ABI ids; the old names
are deprecated aliases for one release.

- `test/script-abi.test.ts`: `SCRIPT_V1_REFERENCE_KINDS` is `SCRIPT_REFERENCE_KINDS`.
- `test/skitterer-pack.test.ts`: `SCRIPT_V1_READS`, `SCRIPT_V1_LISTS` and their name types come from
  `@wildshard/format/scriptAbiIds` as `SCRIPT_READS`, `SCRIPT_LISTS`, `ScriptReadName` and `ScriptListName`.

`wildshard upgrade 0.10.1` moved the pins and passed check (a patch, no migration); the build re-stamped
`src/hero.json`. Typecheck and `script-abi` pass locally. The skitterer pack test reads the engine-built product,
which only CI builds (`Missing current product sunscar-dunes` here, as before the rename); the rename is checked by
the typecheck.

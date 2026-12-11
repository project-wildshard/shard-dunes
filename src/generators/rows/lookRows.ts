import { DUSK_CLOCK } from './lastLight';
import { LAST_LIGHT } from './lightLook';

/**
 * HOST-AUDIT HA6 and HA7 (switch `look`): the painted look's held clock and its painter light leave `look/painted` for
 * the generic rows, as format's `ha6-day-sky` and `ha7-look-style` repairs write them from the old section. The clock is
 * the first `world/days` row, `fixed` (the look's `hold`), its sun path the same heading (250° is -110°); the light the
 * `look/look` style's `painted` preset, the same seven params under the engine's own GLSL names (`painter`,
 * `WS_NO_PAINTER`: no Dunes material defines the old `SUNSCAR_NO_RIM`; props opt out by `materialOptOut`).
 */
export const DUSK_DAY_ROW = { ...DUSK_CLOCK, id: 'day', mode: 'fixed', sun: { ...DUSK_CLOCK.sun, azimuthOffset: -110 } } as const;

const { prefix: _prefix, optOut: _optOut, ...params } = LAST_LIGHT;
/** The painted lighting preset with Last Light's params. */
export const LAST_LIGHT_STYLE = { lighting: { preset: 'painted', params } } as const;

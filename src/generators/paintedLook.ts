import { Vector3 } from 'three';
import { SIGNAL_DUSK_LOOK } from './rows/lastLight';
import { LAST_LIGHT, LAST_LIGHT_SUN } from './rows/lightLook';
import { haPort } from './haPorts';

/** Original dusk field, unnormalised rim direction and material opt-out. With the `look` switch (HA6, HA7) the clock and
 *  the light are the `world/days` row and the `look/look` style (rows/lookRows.ts). */
export function signalPaintedPresentation(): unknown {
  const row = SIGNAL_DUSK_LOOK, dir = new Vector3(...row.key.dir).normalize();
  const own = haPort('look') ? {} : { clock: row.clock, light: LAST_LIGHT };
  return { look: { fog: row.fog, ...own, hold: true, lightScope: 'material',
    sun: { dir: { x: dir.x, y: dir.y, z: dir.z }, colour: row.key.color, intensity: row.key.intensity },
    state: { deep: row.key.deep, curves: row.curves }, sky: { kind: 'strips', row: row.sky } },
    state: 'dusk', terrain: 'declared', materialSun: LAST_LIGHT_SUN, materialOptOut: 'sunscarNoRim' };
}

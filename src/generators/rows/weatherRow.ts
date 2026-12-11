import { SIGNAL_WEATHER_FIELDS } from '../weatherFields';

const STILL = { overcast: 0, rain: 0, wet: 0, wind: 0, fog: 0 } as const;
/** The first hold's priority; each later step one less, so the first step that holds wins (the field's first match). */
const FIRST_PRIORITY = 99;

/**
 * HOST-AUDIT HA9 (switch `weather`): the dusk's eased field as the climate of one plain `world/weather` row, the row
 * format's `ha9-weather-climate` repair writes from the `weather.fields` page feature: a calm, still carrier state all
 * day; one channel per field (its rest the field's `else`, its range, its linear ease, writing the host field); one hold
 * per step, read over the quest's flags, first step first. The server runs it and the page's climate view writes the
 * field, so the page feature goes.
 */
export function signalWeatherRow(quest: string): unknown {
  const fields = SIGNAL_WEATHER_FIELDS.fields;
  return { id: 'weather', states: [{ id: 'calm', next: 'calm', length: [86400, 86400], numbers: { ...STILL } }], initial: { ...STILL },
    soak: 0, dry: 0, modes: [], climate: {
      channels: fields.map(row => ({ id: row.field.replaceAll('.', '-'), rest: row.else, range: [row.min, row.max], ease: row.ease.rate, easing: 'linear', field: row.field })),
      holds: fields.flatMap(row => row.steps.map((step, i) => ({ id: `${row.field.replaceAll('.', '-')}.step-${String(i + 1)}`, while: step.when, quest,
        values: { [row.field.replaceAll('.', '-')]: step.value }, priority: FIRST_PRIORITY - i }))),
    } };
}

import { clientPlanSection as parseClientPlan } from '@wildshard/sdk/platformSections';
import { parsePersistedQuestPage } from '@wildshard/sdk/quests';
import { SIGNAL_PAGE_PROGRAM } from './rows/population';
import { WHIP_ITEMS } from './rows/items';
import { SIGNAL_SCENE_MOTION } from './clientMotion';
import { SIGNAL_EMITTERS } from './lightEmitters';
import { SIGNAL_WEATHER_FIELDS } from './weatherFields';
import { haPort } from './haPorts';

const calls = new Map<string, unknown>([['dusk', { settle: 'weather.fields' }], ['logbook', { action: 'logbook' }],
  ['well.pull', { action: 'crank' }], ['well.take', { action: 'well' }],
  ...[0, 1, 2].flatMap(i => [`pour.${String(i)}`, `light.${String(i)}`].map(action => [action, { action }] as const))]);
/** The original saved checkpoints invoke accepted page rules and native motion. */
export function signalClientPlan(page: unknown): ReturnType<typeof parseClientPlan> {
const { capture, ...quest } = parsePersistedQuestPage(page);
return parseClientPlan({ version: 1, features: [
  { kind: 'strings.register' }, { kind: 'world.scenes' }, { kind: 'motion.channels', rows: SIGNAL_SCENE_MOTION },
  { kind: 'player.enter', pitch: -0.1 },
  { kind: 'light.emitters', rows: SIGNAL_EMITTERS },
  // HOST-AUDIT HA9 (switch `weather`): the dusk is the climate of world/weather (rows/weatherRow.ts), so the page feature
  // and its captures' settle steps go (the climate eases toward the flags' hold; a capture no longer snaps it)
  ...haPort('weather') ? [] : [{ kind: 'weather.fields' as const, rows: SIGNAL_WEATHER_FIELDS, quest: quest.id }],
  { kind: 'held.melee', item: WHIP_ITEMS.loadout.primary, stage: 'equipment', targets: 'raycast' },
  { kind: 'quest.page', rows: quest, promptOrder: 'page-npc',
    capture: { ...haPort('weather') ? {} : { dusk: [{ settle: 'weather.fields' }] }, ...Object.fromEntries(Object.entries(capture ?? {}).map(([name, steps]) => [name, steps.flatMap(step => {
      if ('flag' in step) return [step];
      const call = calls.get(step.call); if (call === undefined) throw new Error('Unknown authored Signal capture');
      return haPort('weather') && step.call === 'dusk' ? [] : [call];
    })])) },
  },
  // OF19c1: her fight is a declared encounter (the quest page summons it); the marked telegraph blows her storm off its row
  { kind: 'boss.telegraph', actor: SIGNAL_PAGE_PROGRAM.fight.id, view: { kind: 'marked', rows: SIGNAL_PAGE_PROGRAM.fight.presentation } },
  // OF29e6: no population.homes row; an engine with OF29e4 stands the page population from the declared files
  // HOST-AUDIT `debug.handle` (HA21, S52): the engine's dev tools expose a running world; the page kind is deprecated
  ...haPort('debug') ? [] : [{ kind: 'debug.expose' as const, name: 'sunscar' }],
] });

}

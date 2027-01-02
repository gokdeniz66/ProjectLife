import type { EventDef } from '../../engine/types';
import { childhood } from './childhood';
import { teen } from './teen';
import { bonds } from './bonds';
import { work } from './work';
import { life } from './life';
import { shadow } from './shadow';
import { everyday } from './everyday';
import { crossroads } from './crossroads';
import { hitman } from './hitman';
import { trapEvents } from './trap';
import { underworld } from './underworld';
import { system } from './system';

/** Every event in the game. Add a file, spread it here, and give it texts in each locale. */
export const EVENTS: EventDef[] = [...childhood, ...teen, ...bonds, ...work, ...life, ...shadow, ...everyday, ...crossroads, ...hitman, ...trapEvents.filter((e) => e.id !== 'x_trap'), ...underworld, ...system];

const MAP = new Map(EVENTS.map((e) => [e.id, e]));
export const eventById = (id: string) => MAP.get(id);

import type { EventTexts } from '../../../types';
import { childhood } from './childhood';
import { teen } from './teen';
import { bonds } from './bonds';
import { work } from './work';
import { life } from './life';
import { shadow } from './shadow';
import { everyday } from './everyday';
import { crossroads } from './crossroads';
import { system } from './system';

export const events: EventTexts = { ...childhood, ...teen, ...bonds, ...work, ...life, ...shadow, ...everyday, ...crossroads, ...system };

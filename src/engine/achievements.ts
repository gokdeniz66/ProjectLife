import { ACHIEVEMENTS } from '../content/achievements';
import type { GameState } from './types';

/** Adds newly earned achievements to the life and returns their ids. */
export function checkAchievements(s: GameState): string[] {
  const fresh = ACHIEVEMENTS.filter((a) => !s.achievements.includes(a.id) && a.test(s)).map((a) => a.id);
  s.achievements.push(...fresh);
  return fresh;
}

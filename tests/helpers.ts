import { act, actionBlock, ACTIONS, CAREERS, PROGRAMS, PROPERTIES, MISSIONS, RACKETS, BUSINESSES } from '../src/engine/actions';
import { choose, visibleChoices } from '../src/engine/director';
import { CONTACTS, HITS, SECURITY } from '../src/content/assets';
import { ageUp, canAge, createLife } from '../src/engine/life';
import type { GameState, Mode } from '../src/engine/types';

/** Small separate PRNG so the bot never touches the save's own randomness. */
export function prng(seed: number) {
  let a = seed * 7919 + 13;
  return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; };
}
export type Style = 'random' | 'crime' | 'career' | 'passive';

export function playYear(s: GameState, r: () => number, style: Style, onEvent?: (s: GameState) => void) {
  let guard = 0;
  while (s.current && s.alive) {
    if (guard++ > 30) throw new Error(`endless year ${s.age} ${s.current.id}`);
    onEvent?.(s);
    const open = visibleChoices(s, s.current).filter((c) => !c.locked);
    if (!open.length) throw new Error(`no open choice in ${s.current.id}`);
    const id = s.current.id;
    if (!choose(s, open[Math.floor(r() * open.length)]!.choice.id)) throw new Error(`choice failed in ${id}`);
    s.cines = [];
    if (s.alive) { botActs(s, r, style); pumpAll(s); }
  }
}
import { pump } from '../src/engine/director';
const pumpAll = (s: GameState) => pump(s);

function botActs(s: GameState, r: () => number, style: Style) {
  if (style === 'passive' || s.current) return;
  const people = Object.values(s.chars).filter((c) => c.alive).map((c) => c.id);
  const any = <T,>(l: readonly T[]) => l[Math.floor(r() * l.length)];
  const ids = ACTIONS.map((a) => a.id).filter((id) => {
    if (style === 'career') return !/petty|gang|racket|mission|contract|trap|cook_|sell_|rip|recruit|expand|launder|gamble|port|mule|bribe|phones|deal|stash/.test(id);
    return true;
  });
  const focus = style === 'career' ? ['enrol', 'study', 'apply', 'workhard', 'raise', 'buy', 'time', 'date', 'movein', 'propose', 'trychild', 'gym', 'invest']
    : style === 'crime' ? ['petty_shoplift', 'petty_scam', 'petty_burglary', 'petty_fraud', 'petty_debts', 'petty_cars', 'joingang', 'foundgang', 'recruit', 'treatcrew', 'racket', 'mission', 'contract', 'trap', 'trap', 'trap_secure', 'cook_self', 'cook_hired', 'sell_street', 'sell_regulars', 'sell_bulk', 'rip', 'expand', 'launder', 'laylow', 'port', 'bribe', 'bribe', 'phones', 'deal', 'stash', 'p_message'] : [];
  for (let i = 0; i < 5 && !s.current; i++) {
    const id = focus.length && r() < 0.8 ? any(focus)! : any(ids)!;
    const pool = id === 'enrol' ? PROGRAMS : id === 'apply' ? CAREERS : id === 'buy' ? PROPERTIES : id === 'mission' ? MISSIONS : id === 'contract' ? HITS : id === 'bribe' ? CONTACTS : id === 'trap_secure' ? SECURITY : id === 'racket' || id === 'closeracket' ? RACKETS : id === 'startbiz' ? BUSINESSES : null;
    const arg = pool ? (any(pool as readonly { id: string }[])!).id
      : id === 'invest' || id === 'withdraw' ? '0.5'
      : /biz$/.test(id) ? s.businesses[0]?.uid : id === 'sell' || id === 'rentout' ? s.properties[0]?.uid : any(people);
    if (!actionBlock(s, id, arg)) act(s, id, arg);
  }
}

export function live(seed: number, style: Style, onEvent?: (s: GameState) => void, onYear?: (s: GameState) => void, mode: Mode = 'full'): GameState {
  const r = prng(seed);
  const s = createLife('Sam de Vries', seed * 1000003, 1_800_000_000_000, mode);
  while (s.alive) {
    playYear(s, r, style, onEvent);
    if (!s.alive) break;
    onYear?.(s);
    if (!canAge(s)) throw new Error(`stuck at ${s.age}`);
    ageUp(s);
    if (s.age > 125) throw new Error('immortal');
  }
  return s;
}

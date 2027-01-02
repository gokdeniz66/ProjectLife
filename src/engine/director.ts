import { EVENTS, eventById } from '../content/events';
import { crossroads } from '../content/events/crossroads';
import { applyFx, diff, impactOf, odds, record, roll, snapshot } from './effects';
import { buildCast, canCast } from './people';
import { crownOffer, inEbi, reachesCell } from './underworld';
import { chance, int, weighted } from './rng';
import type { ChoiceDef, EventDef, GameState, PendingEvent } from './types';

function inPlace(s: GameState, e: EventDef) {
  const where = e.where ?? 'free';
  return where === 'any' || (where === 'prison') === !!s.prison;
}

function rested(s: GameState, e: EventDef, ease = 1) {
  const last = s.seen[e.id];
  return last === undefined || (e.cd !== undefined && s.age - last >= Math.max(2, e.cd * ease));
}

/** `ease` below 1 shortens cooldowns; only used when a quiet life has run out of fresh moments. */
export function eligible(s: GameState, e: EventDef, ease = 1): boolean {
  if (e.w === 0) return false;
  if (inEbi(s) && !reachesCell(e.id, e.cast)) return false;
  return s.age >= e.age[0] && s.age <= e.age[1] && inPlace(s, e) && rested(s, e, ease) && canCast(s, e.cast) && (!e.if || e.if(s));
}

function weight(s: GameState, e: EventDef) {
  const base = typeof e.w === 'function' ? e.w(s) : e.w ?? 1;
  const sameYear = s.yearCats.filter((c) => c === e.cat).length;
  const repeat = s.seen[e.id] !== undefined ? 0.35 : 1;
  // Events tied to what this player has actually done beat the generic ones.
  const personal = e.if || e.cast ? 1.5 : 1;
  // A short life only has room for what matters.
  const matters = s.mode !== 'short' ? 1 : e.choices.some((c) => c.fx?.major || c.fx?.next) ? 2.5 : e.id.startsWith('d_') ? 0.15 : 0.7;
  return base * matters * personal * repeat * Math.pow(0.28, sameYear);
}

function instantiate(s: GameState, e: EventDef, cast = {}, vars = {}): PendingEvent | null {
  const full = buildCast(s, e.cast, cast);
  if (!full) return null;
  return { uid: s.nextUid++, id: e.id, cast: full, vars: { ...vars, ...(e.vars?.(s, full) ?? {}) } };
}

/** Consequences that only make sense while the thing they are about still exists. */
const STILL: Record<string, (s: GameState, cast: Record<string, string>, vars: Record<string, string | number>) => boolean> = {
  sys_promotion: (s) => !!s.job, sys_fired: (s) => !!s.job, sys_layoff: (s) => !!s.job, sys_career_over: (s) => !!s.job, sys_retire: (s) => !!s.job && !s.retired,
  sys_field_offer: (s, _c, v) => !s.prison && s.job?.career !== v.career,
  sys_study_trouble: (s) => !!s.education.current,
  sys_wedding: (s, c) => !s.prison && together(s, c), sys_after_school: (s) => !s.prison, sys_partner_leaves: together,
  sys_betrayal: (s) => !!s.crime.gang, sys_gang_war: (s) => !!s.crime.gang, sys_leave_gang: (s) => !!s.crime.gang,
  sys_biz_fail: (s, _c, v) => s.businesses.some((b) => b.uid === v.bizId),
  trap_raid: (s) => !!s.crime.trap && !s.prison, trap_rip: (s) => !!s.crime.trap && !s.prison, trap_overdose: (s) => !s.prison, wanted_life: (s) => !!s.flags.wanted && !s.prison,
  uw_crown: (s) => !!s.crime.gang && !s.prison, uw_corrupt: (s, _c, v) => !s.prison && !!s.flags[`c_${v.whoId}`], uw_stash: (s) => !!s.flags.stash, sys_seize: (s) => s.crime.dirty + (s.flags.shaky ?? 0) > 1000,
  sys_debt: (s) => s.debt > 1000, sys_birth: (s) => !!s.flags.expecting,
};
function together(s: GameState, cast: Record<string, string>) {
  return ['partner', 'spouse'].includes(s.chars[cast.p ?? '']?.kind ?? '');
}

/** Scheduled people may have died or left in the meantime; such an event quietly lapses. */
function stillValid(s: GameState, cast: Record<string, string>, e: EventDef) {
  if (!inPlace(s, e) && !e.id.startsWith('sys_')) return false;
  if (e.id.startsWith('sys_loss')) return true;
  return Object.entries(cast).every(([role, id]) => {
    if (role.startsWith('late')) return true;
    const c = s.chars[id];
    if (!c?.alive) return false;
    return !['partner', 'spouse', 'lover'].includes(e.cast?.[role] ?? '') || c.kind === 'partner' || c.kind === 'spouse';
  });
}

export const dueNow = (s: GameState) => s.scheduled.some((x) => x.age <= s.age);

/** Makes sure there is a current event whenever this year still owes the player one. */
export function pump(s: GameState) {
  if (!s.alive) { s.current = null; return; }
  while (!s.current) {
    const idx = s.scheduled.findIndex((x) => x.age <= s.age);
    if (idx >= 0) {
      const item = s.scheduled.splice(idx, 1)[0]!;
      const def = eventById(item.id);
      if (!def || !stillValid(s, item.cast, def) || STILL[item.id]?.(s, item.cast, item.vars) === false || (def.if && !def.id.startsWith('sys_') && !def.if(s))) continue;
      s.current = instantiate(s, def, item.cast, item.vars);
      if (s.current) {
        s.planned = Math.max(s.planned, s.resolved + 1);
        s.yearCats.push(def.cat);
      }
      continue;
    }
    if (s.resolved >= s.planned) return;
    let open = EVENTS.filter((e) => eligible(s, e));
    if (!open.length) open = EVENTS.filter((e) => eligible(s, e, 0.45));
    const pool = open.map((item) => ({ item, w: weight(s, item) }));
    const def = weighted(s, pool);
    if (!def) { s.planned = s.resolved; return; }
    s.current = instantiate(s, def);
    if (!s.current) return;
    s.yearCats.push(def.cat);
  }
}

const isDue = (s: GameState, id: string) => s.scheduled.some((x) => x.age <= s.age && x.id === id);
/** News a short life takes in its stride, with the answer most people would give. */
const PASSING: Record<string, string> = { sys_promotion: 'accept', sys_grandchild: 'knit', sys_loss_other: 'letter', sys_sibling_born: 'hold', sys_retire: 'party', sys_loss_parent: 'silent', sys_debt: 'plan',
  sys_field_offer: 'take', sys_layoff: 'package', sys_arrest: 'silent' };
/** The first time still deserves the player's own answer. */
const FIRST_TIME = ['sys_loss_parent', 'sys_debt'];

/** Lets the small news of a skipped year happen without stopping for it. */
export function letPass(s: GameState) {
  for (const [id, choice] of Object.entries(PASSING)) {
    if (FIRST_TIME.includes(id) && s.seen[id] === undefined) continue;
    while (s.alive && isDue(s, id)) {
      const at = s.scheduled.findIndex((x) => x.age <= s.age && x.id === id);
      // Turning against everyone you know is never decided in passing.
      if (id === 'sys_arrest' && crownOffer(s, s.scheduled[at]!.vars)) break;
      const item = s.scheduled.splice(at, 1)[0]!;
      const def = eventById(id)!;
      if (!stillValid(s, item.cast, def) || STILL[id]?.(s, item.cast, item.vars) === false) continue;
      s.current = instantiate(s, def, item.cast, item.vars);
      if (s.current && choose(s, choice)) s.history[s.history.length - 1]!.q = 1;
      s.current = null;
    }
  }
}

/** True when something happened that a life cannot skip past. */
export const mustStop = (s: GameState) => s.scheduled.some((x) => x.age <= s.age && /^(sys_|trap_r|wanted_|uw_)/.test(x.id)
  && STILL[x.id]?.(s, x.cast, x.vars) !== false);

/** Short lives get their big turns as story moments: at most one per jump, and only when it fits. */
export function offerCrossroads(s: GameState) {
  const due = s.scheduled.filter((x) => x.age <= s.age).length;
  if (due >= s.planned) return;
  const next = crossroads.find((e) => s.age >= e.age[0] && s.age <= e.age[1] && inPlace(s, e) && rested(s, e) && canCast(s, e.cast) && (!e.if || e.if(s)));
  if (next) s.scheduled.push({ id: next.id, age: s.age, cast: {}, vars: {} });
}

export function planYear(s: GameState) {
  s.resolved = 0;
  s.yearCats = [];
  const a = s.age;
  if (s.mode === 'short') { s.planned = a >= 15 && !s.prison && chance(s, 0.2) ? 2 : 1; return; }
  const [lo, hi] = s.prison ? [3, 4] : a < 4 ? [3, 3] : a < 13 ? [3, 4] : a < 18 ? [4, 5] : a < 30 ? [3, 5] : a < 65 ? [3, 4] : [3, 4];
  s.planned = int(s, lo, hi) + (chance(s, 0.08) ? 1 : 0);
}

export function visibleChoices(s: GameState, p: PendingEvent): { choice: ChoiceDef; locked: string | null; odds: number | null }[] {
  const def = eventById(p.id);
  if (!def) return [];
  const list = def.choices
    .filter((c) => !c.if || c.if(s, p.cast, p.vars))
    .map((choice) => {
      let locked: string | null = null;
      if (choice.need && !choice.need.ok(s, p.cast, p.vars)) locked = choice.need.why;
      const amt = typeof p.vars.amt === 'number' ? p.vars.amt : 0;
      const cost = -((choice.fx?.cash ?? 0) + (choice.fx?.amt ?? 0) * amt);
      if (!locked && cost > 0 && s.cash < cost) locked = 'cash';
      return { choice, locked, odds: odds(s, choice, p.cast, p.vars) };
    });
  // Never leave the player without a way forward: necessity becomes debt.
  if (list.every((c) => c.locked)) list.forEach((c) => (c.locked = null));
  return list;
}

export interface Outcome { entryIndex: number }

export function choose(s: GameState, choiceId: string): Outcome | null {
  const p = s.current;
  if (!p) return null;
  const def = eventById(p.id);
  const opt = visibleChoices(s, p).find((c) => c.choice.id === choiceId);
  if (!def || !opt || opt.locked) return null;
  const before = snapshot(s);
  const result = roll(s, opt.odds);
  const fx = result === 0 ? opt.choice.fx : opt.choice.lose ?? opt.choice.fx;
  s.seen[def.id] = s.age;
  s.current = null;
  s.resolved += 1;
  applyFx(s, fx, p.cast, p.vars, { e: def.id, c: choiceId });
  // Merely being part of a moment counts as contact.
  for (const id of Object.values(p.cast)) if (s.chars[id]) s.chars[id]!.lastContact = s.age;
  const d = diff(s, before);
  record(s, {
    a: s.age, k: 'event', e: def.id, c: choiceId, o: result,
    ...(Object.keys(p.cast).length ? { cast: p.cast } : {}),
    ...(Object.keys(p.vars).length ? { vars: p.vars } : {}),
    d, i: impactOf(s, before, d, fx), ...(fx?.major ? { m: 1 as const } : {}),
  });
  if (s.alive && s.stats.health <= 0.5) applyFx(s, { die: s.illness ? 'illness' : 'collapse' }, {}, {});
  return { entryIndex: s.history.length - 1 };
}

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { ACHIEVEMENTS } from '../src/content/achievements';
import { ui as en } from '../src/i18n/locales/en/ui';
import { ui as nl } from '../src/i18n/locales/nl/ui';

const flat = (o: object, p = ''): Record<string, string> => Object.fromEntries(Object.entries(o).flatMap(([k, v]) => (typeof v === 'object' ? Object.entries(flat(v, `${p}${k}.`)) : [[p + k, v as string]])));
const E = flat(en);
const N = flat(nl);
const files = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) && !p.includes('locales') ? [p] : []; });
const src = files('src').map((f) => ({ f, t: readFileSync(f, 'utf8') }));
const has = (k: string) => k in E || `${k}_other` in E || Object.keys(E).some((x) => x.startsWith(`${k}.`));

it('has the same keys and placeholders in both languages', () => {
  expect(Object.keys(N)).toEqual(Object.keys(E));
  const ph = (s: string) => [...s.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]).sort().join();
  expect(Object.keys(E).filter((k) => ph(E[k]!) !== ph(N[k]!))).toEqual([]);
});

it('knows every key the interface asks for', () => {
  const missing = new Set<string>();
  for (const { f, t } of src) {
    for (const m of t.matchAll(/'((?:common|home|new|tab|game|odds|need|stats|standing|self|people|path|money|crime|prison|log|lives|totals|records|ach|report|share|settings|data|credits|pwa|toast)\.[a-zA-Z_.]+)'/g)) if (!has(m[1]!)) missing.add(`${f}: ${m[1]}`);
  }
  for (const a of ACHIEVEMENTS) if (!has(`ach.${a.id}.name`) || !has(`ach.${a.id}.desc`)) missing.add(a.id);
  expect([...missing]).toEqual([]);
});

it('has no visible text hardcoded in components', () => {
  const ok = /^(LIFE|your story|\+|React, Vite.*|In welke taal wil je leven\?|Which language will you live in\?)$/;
  const bad: string[] = [];
  for (const { f, t } of src) if (f.endsWith('.tsx')) for (const m of t.matchAll(/<(?:p|span|h1|h2|h3|button|li|dt|dd|th|td|label)\b[^<>{}]*>([^<>{}]*[A-Za-z]{2}[^<>{}]*)</g)) if (!ok.test(m[1]!.trim())) bad.push(`${f}: ${m[1]}`);
  expect(bad).toEqual([]);
});

import { useTranslation } from 'react-i18next';
import type { Deltas as D, GameState, StatKey } from '../engine/types';
import { money, num } from '../i18n/render';
import { useLang } from '../state/prefs';

const STATS: StatKey[] = ['health', 'happiness', 'intelligence', 'confidence', 'appearance', 'reputation'];

/** What a moment changed, in plain words and numbers. */
export function Deltas({ d, game }: { d: D | undefined; game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  if (!d) return null;
  const items: { k: string; label: string; v: string; good: boolean }[] = [];
  const sign = (n: number) => (n > 0 ? '+' : '−');
  for (const k of STATS) if (d[k]) items.push({ k, label: t(`stats.${k}`), v: `${sign(d[k]!)}${num(lang, Math.abs(d[k]!))}`, good: d[k]! > 0 });
  for (const [k, flip] of [['cash', false], ['debt', true], ['dirty', false]] as const) {
    const v = d[k];
    if (v) items.push({ k, label: t(`money.${k}`), v: `${sign(v)}${money(lang, Math.abs(v))}`, good: flip ? v < 0 : v > 0 });
  }
  if (d.heat) items.push({ k: 'heat', label: t('crime.heat'), v: `${sign(d.heat)}${Math.abs(d.heat)}`, good: d.heat < 0 });
  if (d.crim) items.push({ k: 'crim', label: t('crime.rep'), v: `${sign(d.crim)}${Math.abs(d.crim)}`, good: d.crim > 0 });
  for (const [id, v] of Object.entries(d.rel ?? {}).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 4)) {
    const r = Math.round(v);
    if (r && game.chars[id]) items.push({ k: id, label: game.chars[id]!.first, v: `${sign(r)}${Math.abs(r)}`, good: r > 0 });
  }
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm" aria-label={t('game.changes')}>
      {items.map((i, n) => (
        <li key={i.k} className="rise num" style={{ animationDelay: `${180 + n * 60}ms` }}>
          <span className="text-ash">{i.label}</span> <span className={i.good ? 'text-sage' : 'text-[#ea8377]'}>{i.v}</span>
        </li>
      ))}
    </ul>
  );
}

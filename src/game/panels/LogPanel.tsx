import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { GameState } from '../../engine/types';
import { fill, pack, tell } from '../../i18n/render';
import { useLang } from '../../state/prefs';
import { Segmented } from '../../ui/kit';

/** The logbook: every year, newest first, with the big moments standing out. */
export function LogPanel({ game: s }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const [view, setView] = useState<'all' | 'big'>('all');
  const [limit, setLimit] = useState(12);
  const ages = useMemo(() => {
    const m = new Map<number, { stones: string[]; rows: { title: string; choice: string; text: string; big: boolean }[] }>();
    const at = (a: number) => m.get(a) ?? m.set(a, { stones: [], rows: [] }).get(a)!;
    for (const x of s.milestones) { const k = pack(lang).milestones[x.key]; if (k) at(x.age).stones.push(fill(lang, k, s, x.cast, x.vars, x.age)); }
    for (const h of s.history) if (view === 'all' || h.m) at(h.a).rows.push({ ...tell(lang, s, h), big: !!h.m });
    return [...m.entries()].sort((a, b) => b[0] - a[0]);
  }, [s, lang, view]);
  return (
    <>
      <Segmented label={t('log.view')} value={view} onChange={setView} options={[{ id: 'all', label: t('log.all') }, { id: 'big', label: t('log.big') }]} />
      <ol className="mt-5">
        {ages.slice(0, limit).map(([age, d]) => (
          <li key={age} className="grid grid-cols-[2.75rem_1fr] border-t rule py-3">
            <span className="display num text-2xl leading-tight text-(--accent)">{age}</span>
            <div className="min-w-0 space-y-2.5">
              {d.stones.map((x, i) => <p key={i} className="story text-lg leading-snug">{x}</p>)}
              {d.rows.map((r, i) => <p key={i} className="text-[0.9375rem] leading-snug"><span className={r.big ? 'text-ink' : 'text-ink/80'}>{r.title}</span>{r.choice && <span className="italic text-ash"> · {r.choice.replace(/\.$/, '')}</span>}<span className="mt-0.5 block text-sm text-smoke">{r.text}</span></p>)}
            </div>
          </li>
        ))}
      </ol>
      {ages.length > limit && <button className="btn mt-3 w-full" onClick={() => setLimit(limit + 20)}>{t('log.earlier')}</button>}
    </>
  );
}

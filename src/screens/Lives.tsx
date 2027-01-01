import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { netWorth } from '../engine/money';
import { buildReport, type Report } from '../engine/report';
import { date, moneyShort, pack, term } from '../i18n/render';
import { SLOTS } from '../persistence/db';
import { useApp } from '../state/app';
import { useGame } from '../state/game';
import { useLang } from '../state/prefs';
import { Confirm, Page } from '../ui/kit';
import { Icon } from '../ui/icons';

type Ask = { kind: 'save'; slot: number; name: string } | { kind: 'done'; id: string; name: string };

export function Lives() {
  const { t } = useTranslation();
  const lang = useLang();
  const { go, saves, completed, removeSave, removeCompleted, unreadable } = useApp();
  const game = useGame();
  const [ask, setAsk] = useState<Ask | null>(null);
  const [pair, setPair] = useState<string[]>([]);
  const done = [...completed].sort((a, b) => b.finishedAt - a.finishedAt);
  const open = (slot: number) => { if (game.resume(slot)) { audio.play('choice'); go('game'); } };
  const reports = pair.flatMap((id) => { const r = completed.find((c) => c.id === id); return r ? [buildReport(r.state, r.finishedAt)] : []; });
  const mark = (id: string) => setPair((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p.slice(-1), id]));
  const remove = () => {
    if (!ask) return;
    if (ask.kind === 'save') { if (game.slot === ask.slot) game.close(); void removeSave(ask.slot); }
    else { setPair((p) => p.filter((x) => x !== ask.id)); void removeCompleted(ask.id); }
    setAsk(null);
  };
  return (
    <Page title={t('home.lives')} onBack={() => go('home')}>
      {unreadable > 0 && <p className="mb-6 border-l-2 border-blood pl-3 text-ash">{t('lives.unreadable', { count: unreadable })}</p>}
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <section>
          <h2 className="display text-2xl">{t('lives.running')}</h2>
          <p className="mt-1 text-sm text-ash">{t('lives.slots', { used: saves.length, total: SLOTS })}</p>
          <ul className="mt-4 border-b rule">
            {saves.map(({ slot, state: s }) => (
              <li key={slot} className="flex items-center border-t rule">
                <button className="flex min-h-20 min-w-0 flex-1 items-center gap-4 py-3 text-left" onClick={() => open(slot)} data-slot={slot}>
                  <span className="display num w-14 text-4xl text-(--accent)">{s.age}</span>
                  <span className="min-w-0 flex-1"><span className="display block truncate text-xl">{s.name} {s.surname}</span><span className="num block truncate text-sm text-ash">{s.mode === 'short' && `${t('new.modeShort')}, `}{moneyShort(lang, netWorth(s))}, {date(lang, s.updatedAt)}</span></span>
                </button>
                <button className="icon-btn text-ash" aria-label={t('lives.delete', { name: s.name })} onClick={() => setAsk({ kind: 'save', slot, name: s.name })}><Icon name="trash" size={19} /></button>
              </li>
            ))}
            {saves.length < SLOTS && <li><button className="row min-h-16" onClick={() => go('new')}><span className="w-14 text-2xl text-ash" aria-hidden="true">+</span>{t('home.new')}</button></li>}
          </ul>
        </section>
        <section>
          <h2 className="display text-2xl">{t('lives.finished')}</h2>
          <p className="mt-1 text-sm text-ash">{t(done.length > 1 ? 'lives.pickTwo' : done.length ? 'lives.one' : 'lives.none')}</p>
          <ul className="mt-4 border-b rule">
            {done.map(({ id, state: s, finishedAt }) => {
              const r = buildReport(s, finishedAt);
              return (
                <li key={id} className="flex items-center border-t rule">
                  {done.length > 1 && (
                    <label className="grid size-11 shrink-0 cursor-pointer place-items-center"><input type="checkbox" className="peer sr-only" checked={pair.includes(id)} onChange={() => mark(id)} aria-label={t('lives.compareWith', { name: r.name })} />
                      <span className="grid size-5 place-items-center border border-ink/35 text-night peer-checked:border-(--accent) peer-checked:bg-(--accent) peer-focus-visible:outline-2 peer-focus-visible:outline-(--accent)">{pair.includes(id) && <Icon name="check" size={16} />}</span>
                    </label>
                  )}
                  <button className="flex min-h-20 min-w-0 flex-1 items-center gap-4 py-3 text-left" onClick={() => { audio.play('tap'); go('report', id); }} data-report={id}>
                    <span className="display num w-14 text-4xl text-ash">{s.age}</span>
                    <span className="min-w-0 flex-1"><span className="display block truncate text-xl">{r.name}</span><span className="block truncate text-sm text-ash">{r.mode === 'short' && `${t('new.modeShort')}, `}{pack(lang).archetypes[r.archetype][0]}, {t('report.causeOf', { cause: term(lang, `causes.${r.cause}`) })}</span></span>
                  </button>
                  <button className="icon-btn text-ash" aria-label={t('lives.delete', { name: r.name })} onClick={() => setAsk({ kind: 'done', id, name: r.name })}><Icon name="trash" size={19} /></button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      {reports.length === 2 && <Compare a={reports[0]!} b={reports[1]!} />}
      <Confirm open={!!ask} title={t('lives.deleteTitle', { name: ask?.name ?? '' })} body={t('lives.deleteBody')} yes={t('common.delete')} onYes={remove} onNo={() => setAsk(null)} />
    </Page>
  );
}

function Compare({ a, b }: { a: Report; b: Report }) {
  const { t } = useTranslation();
  const lang = useLang();
  const rows: [string, (r: Report) => number, (n: number) => string][] = [
    ['report.score', (r) => r.score, String],
    ['report.age', (r) => r.age, String],
    ['report.peak', (r) => r.peakWealth, (n) => moneyShort(lang, n)],
    ['report.wealth', (r) => r.netWorth, (n) => moneyShort(lang, n)],
    ['report.happiness', (r) => r.happiness, String],
    ['report.reputation', (r) => r.reputation, String],
    ['report.children', (r) => r.children, String],
    ['report.marriages', (r) => r.marriages, String],
    ['report.crimes', (r) => r.crimes, String],
    ['report.prison', (r) => r.prisonYears, String],
    ['report.achievements', (r) => r.achievements.length, String],
  ];
  return (
    <section className="rise mt-16" aria-label={t('lives.compare')}>
      <h2 className="display text-3xl">{t('lives.compare')}</h2>
      <table className="num mt-5 w-full table-fixed border-b rule text-left">
        <thead><tr><th className="w-[38%]"><span className="sr-only">{t('lives.measure')}</span></th>{[a, b].map((r) => <th key={r.id} className="display truncate pb-3 pr-2 text-xl font-normal">{r.name}</th>)}</tr></thead>
        <tbody>
          {rows.map(([k, get, show]) => {
            const [x, y] = [get(a), get(b)];
            const max = Math.max(Math.abs(x), Math.abs(y), 1);
            return (
              <tr key={k} className="border-t rule">
                <th scope="row" className="py-3 pr-3 text-sm font-normal text-ash">{t(k)}</th>
                {[x, y].map((v, i) => <td key={i} className="py-3 pr-4 align-top"><span className={v === Math.max(x, y) && x !== y ? '' : 'text-ash'}>{show(v)}</span><span className="mt-1.5 block h-[3px] bg-ink/10"><span className="block h-full bg-(--accent)" style={{ width: `${(Math.max(0, v) / max) * 100}%` }} /></span></td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}

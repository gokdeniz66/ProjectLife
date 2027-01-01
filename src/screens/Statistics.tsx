import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { buildReport, type Report } from '../engine/report';
import { moneyShort, num, years } from '../i18n/render';
import { useApp } from '../state/app';
import { useLang } from '../state/prefs';
import { Page } from '../ui/kit';

export function Statistics() {
  const { t } = useTranslation();
  const lang = useLang();
  const { go, completed, saves } = useApp();
  const all = useMemo(() => completed.map((r) => buildReport(r.state, r.finishedAt)), [completed]);
  const running = useMemo(() => saves.map((r) => buildReport(r.state, r.state.updatedAt)), [saves]);
  const every = [...all, ...running];
  const sum = (f: (r: Report) => number) => every.reduce((n, r) => n + f(r), 0);
  const best = (f: (r: Report) => number, list = all) => list.reduce<Report | null>((m, r) => (!m || f(r) > f(m) ? r : m), null);
  const records: [string, Report | null, (r: Report) => string][] = [
    ['longest', best((r) => r.age), (r) => years(lang, r.age)],
    ['richest', best((r) => r.peakWealth, every), (r) => moneyShort(lang, r.peakWealth)],
    ['happiest', best((r) => r.happiness), (r) => `${r.happiness}/100`],
    ['highest', best((r) => r.score), (r) => `${r.score}/100`],
    ['mostChildren', best((r) => r.children, every), (r) => num(lang, r.children)],
    ['mostWanted', best((r) => r.crimes, every), (r) => num(lang, r.crimes)],
    ['longestPrison', best((r) => r.prisonYears, every), (r) => years(lang, r.prisonYears)],
  ];
  const totals: [string, string][] = [
    ['lives', num(lang, every.length)], ['finished', num(lang, all.length)], ['years', num(lang, sum((r) => r.age))], ['decisions', num(lang, sum((r) => r.decisions))],
    ['jobs', num(lang, sum((r) => r.jobs.length))], ['marriages', num(lang, sum((r) => r.marriages))], ['children', num(lang, sum((r) => r.children))], ['businesses', num(lang, sum((r) => r.businesses))],
    ['crimes', num(lang, sum((r) => r.crimes))], ['prison', num(lang, sum((r) => r.prisonYears))],
  ];
  return (
    <Page title={t('home.stats')} onBack={() => go('home')}>
      {!every.length ? <Empty /> : (
        <>
          <dl className="num grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {totals.map(([k, v]) => <div key={k} className="border-t rule pt-3"><dd className="display text-4xl sm:text-5xl">{v}</dd><dt className="mt-1 text-sm text-ash">{t(`totals.${k}`)}</dt></div>)}
          </dl>
          <h2 className="display mt-16 text-3xl">{t('records.title')}</h2>
          <p className="mt-1 text-sm text-ash">{t('records.note')}</p>
          <ul className="mt-5 border-b rule">
            {records.map(([k, r, show]) => (
              <li key={k} className="num flex min-h-16 flex-wrap items-baseline gap-x-6 border-t rule py-4">
                <span className="w-full text-sm text-ash sm:w-64 sm:text-base">{t(`records.${k}`)}</span>
                {r && Number.parseInt(show(r).replace(/\D/g, ''), 10) > 0 ? <><span className="display text-2xl">{show(r)}</span><span className="text-ash">{r.name}</span></> : <span className="text-smoke">{t('records.none')}</span>}
              </li>
            ))}
          </ul>
        </>
      )}
    </Page>
  );
}

function Empty() {
  const { t } = useTranslation();
  const go = useApp((s) => s.go);
  return <div className="max-w-lg"><p className="story text-2xl">{t('totals.empty')}</p><button className="btn btn-main mt-6" onClick={() => go('new')}>{t('home.new')}</button></div>;
}

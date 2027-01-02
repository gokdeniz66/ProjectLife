import { motion } from 'framer-motion';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { buildReport } from '../engine/report';
import { isLife } from '../content/assets';
import type { HistoryEntry } from '../engine/types';
import { fill, fullName, kin, money, moneyShort, pack, tell, term } from '../i18n/render';
import { SceneCanvas } from '../scenes/SceneCanvas';
import { copyText, download, poster, shareLife, shareText, type ShareResult } from '../share/share';
import { useApp } from '../state/app';
import { useLang, useReduced } from '../state/prefs';
import { Curve } from '../ui/Curve';
import { Icon } from '../ui/icons';

function In({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReduced();
  return <motion.div className={className} {...(reduced ? {} : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } })} transition={{ duration: 0.8, delay, ease: [0.22, 0.7, 0.2, 1] }}>{children}</motion.div>;
}

export function ReportScreen() {
  const { t } = useTranslation();
  const lang = useLang();
  const { completed, reportId, go, toast } = useApp();
  const row = completed.find((r) => r.id === reportId);
  const r = useMemo(() => (row ? buildReport(row.state, row.finishedAt) : null), [row]);
  const [busy, setBusy] = useState(false);
  useEffect(() => { audio.setMood('death', 2); }, []);
  useEffect(() => { if (!row) go('lives'); }, [row, go]);
  if (!row || !r) return null;
  const s = row.state;
  const text = () => shareText(t, lang, r);
  const say = (x: ShareResult) => { if (x !== 'cancelled') toast(`share.${x}`, x === 'failed' ? 'bad' : 'info'); };
  const withPoster = async (fn: (b: Blob) => Promise<void> | void) => {
    setBusy(true);
    try { await fn(await poster(t, lang, r)); } catch { say('failed'); } finally { setBusy(false); }
  };
  const [who, line] = pack(lang).archetypes[r.archetype];
  const facts: [string, string][] = [
    ['report.wealth', money(lang, r.netWorth)], ['report.peak', money(lang, r.peakWealth)], ['report.low', money(lang, r.lowWealth)], ['report.debt', money(lang, r.debt)],
    ['report.education', term(lang, `levels.${r.education}`)], ['report.career', r.topJob ? term(lang, `jobs.${r.topJob.career}.${r.topJob.level}`) : t('report.noCareer')],
    ['report.businesses', String(r.businesses)], ['report.marriages', r.divorces ? t('report.marriagesDivorced', { m: r.marriages, d: r.divorces }) : String(r.marriages)],
    ['report.children', r.grandchildren ? t('report.childrenGrand', { c: r.children, g: r.grandchildren }) : String(r.children)], ['report.reputation', `${r.reputation}/100`],
    ['report.happiness', `${r.happiness}/100`], ['report.decisions', String(r.decisions)],
  ];
  const Moment = ({ h }: { h: HistoryEntry }) => { const x = tell(lang, s, h); return <li className="grid grid-cols-[3.25rem_1fr] border-t rule py-4"><span className="display num text-2xl text-(--accent)">{h.a}</span><div><p className="display text-xl leading-snug">{x.title}</p>{x.choice && <p className="story mt-0.5 italic text-ash">{x.choice}</p>}<p className="mt-1 text-ink/80">{x.text}</p></div></li>; };
  return (
    <main style={{ '--accent': '#dcb98c' } as React.CSSProperties}>
      <section className="relative flex min-h-dvh flex-col justify-end overflow-hidden">
        <div className="absolute inset-0"><SceneCanvas id="horizon" ages={[]} accent="#dcb98c" seed={r.age + 2} /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 via-40% to-transparent" />
        <div className="safe-x safe-t absolute inset-x-0 top-0 z-10"><button className="icon-btn -ml-2.5" aria-label={t('common.back')} onClick={() => go('lives')}><Icon name="back" /></button></div>
        <div className="safe-x relative mx-auto w-full max-w-5xl pb-[10dvh]">
          <motion.p className="num text-ash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1.2 }}>{r.born}–{r.born + r.age}{r.mode === 'short' && ` · ${t('new.modeShort')}`}</motion.p>
          <h1 className="display mt-1 text-[clamp(3rem,11vw,8.5rem)] leading-[0.95] font-light" data-report-name>{r.name}</h1>
          <p className="story mt-5 max-w-2xl text-xl text-ink/85 sm:text-2xl">{t('report.opening', { count: r.age, cause: term(lang, `causes.${r.cause}`), town: s.hometown })}</p>
        </div>
      </section>
      <div className="safe-x safe-b mx-auto max-w-5xl space-y-24 py-16 sm:space-y-32">
        <In className="md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-12">
          <div><p className="label">{t('report.legacy')}</p><h2 className="display mt-2 text-4xl sm:text-6xl">{who}</h2><p className="story mt-5 max-w-xl text-xl text-ink/85 sm:text-2xl">{line}</p></div>
          <p className="mt-8 md:mt-0 md:text-right"><span className="display num text-8xl font-light text-(--accent)">{r.score}</span><span className="block text-sm text-ash">{t('report.score')}</span></p>
        </In>

        <In>
          <h2 className="display text-3xl">{t('report.inNumbers')}</h2>
          <dl className="num mt-5 grid gap-x-12 border-b rule sm:grid-cols-2">{facts.map(([k, v]) => <div key={k} className="flex items-baseline justify-between gap-6 border-t rule py-3.5"><dt className="text-ash">{t(k)}</dt><dd className="text-right">{v}</dd></div>)}</dl>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <Curve values={r.wealthLog} format={(v) => moneyShort(lang, v)} label={t('money.netWorth')} />
            <Curve values={r.happyLog} band={[0, 100]} format={(v) => String(Math.round(v))} label={t('stats.happiness')} color="var(--color-sage)" />
          </div>
        </In>

        {r.turning.length > 0 && <In><h2 className="display text-3xl">{t('report.turning')}</h2><ol className="mt-5 border-b rule">{r.turning.map((h, i) => <Moment key={i} h={h} />)}</ol></In>}

        <div className="grid gap-16 md:grid-cols-2">
          <In><h2 className="display text-3xl">{t('report.proud')}</h2>{r.successes.length ? <ul className="mt-5 border-b rule">{r.successes.map((h, i) => <Moment key={i} h={h} />)}</ul> : <p className="mt-4 text-ash">{t('report.noProud')}</p>}</In>
          <In delay={0.1}><h2 className="display text-3xl">{t('report.regret')}</h2>{r.regrets.length ? <ul className="mt-5 border-b rule">{r.regrets.map((h, i) => <Moment key={i} h={h} />)}</ul> : <p className="mt-4 text-ash">{t('report.noRegret')}</p>}</In>
        </div>

        <In>
          <h2 className="display text-3xl">{t('report.people')}</h2>
          {r.closest.length ? (
            <ul className="mt-5 flex flex-wrap gap-x-12 gap-y-6">{r.closest.map((c) => <li key={c.id}><p className="display text-2xl">{fullName(c)}</p><p className="num text-ash">{kin(lang, c)}, {c.age}</p></li>)}</ul>
          ) : <p className="story mt-4 text-xl text-ink/80">{t('report.nobody')}</p>}
          {r.missing.length > 0 && <p className="mt-8 max-w-prose text-ash">{t('report.missing', { names: new Intl.ListFormat(lang, { type: 'conjunction' }).format(r.missing.map((c) => c.first)) })}</p>}
        </In>

        {(r.crimes > 0 || r.convictions.length > 0) && (
          <In>
            <h2 className="display text-3xl">{t('report.shadow')}</h2>
            <p className="story mt-4 max-w-2xl text-xl text-ink/85">{t('report.crimeLine', { rank: t(`rank.${r.highestRank}`), crimes: r.crimes, missions: r.missions })}{r.hits > 0 && ` ${t('report.hitLine', { count: r.hits })}`}</p>
            {r.convictions.length > 0 ? <ul className="num mt-5 border-b rule">{r.convictions.map((c, i) => <li key={i} className="grid grid-cols-[3.25rem_1fr] border-t rule py-3"><span className="text-(--accent)">{c.age}</span><span>{term(lang, `charges.${c.charge}`)}, {isLife(c.years) ? t('report.life') : c.years ? t('report.sentence', { count: c.years }) : t('report.fine', { amount: money(lang, c.fine) })}</span></li>)}</ul> : <p className="mt-3 text-ash">{t('report.neverCaught')}</p>}
          </In>
        )}

        <In>
          <h2 className="display text-3xl">{t('report.timeline')}</h2>
          <ol className="mt-5 columns-1 gap-12 sm:columns-2">{r.milestones.map((m, i) => { const k = pack(lang).milestones[m.key]; return k && <li key={i} className="grid break-inside-avoid grid-cols-[2.75rem_1fr] py-1.5"><span className="num text-(--accent)">{m.age}</span><span>{fill(lang, k, s, m.cast, m.vars, m.age)}</span></li>; })}</ol>
        </In>

        {r.achievements.length > 0 && <In><h2 className="display text-3xl">{t('report.achievements')}</h2><ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">{r.achievements.map((id) => <li key={id} className="flex items-center gap-2"><Icon name="star" size={18} className="text-(--accent)" />{t(`ach.${id}.name`)}</li>)}</ul></In>}

        <In className="border-t rule pt-12">
          <h2 className="display text-4xl sm:text-5xl">{t('report.again')}</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn btn-main min-h-14 px-8 text-lg" onClick={() => { audio.play('choice'); go('new'); }} data-again>{t('report.newLife')}</button>
            <button className="btn min-h-14" disabled={busy} onClick={() => void withPoster(async (b) => say(await shareLife(text(), b)))} data-share><Icon name="share" size={19} />{t('share.share')}</button>
            <button className="btn min-h-14" disabled={busy} onClick={() => void withPoster((b) => { download(b, `life-${r.name.replace(/\s+/g, '-').toLowerCase()}.png`); say('saved'); })} data-poster><Icon name="image" size={19} />{t('share.image')}</button>
            <button className="btn min-h-14" onClick={() => void copyText(text()).then(say)} data-copy><Icon name="copy" size={19} />{t('share.copy')}</button>
          </div>
        </In>
      </div>
    </main>
  );
}

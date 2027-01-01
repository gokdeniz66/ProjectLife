import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { careerById, CAREERS, PROGRAMS, programById } from '../../content/careers';
import { jobBlock, studyBlock } from '../../engine/actions';
import type { GameState } from '../../engine/types';
import { money, term, years } from '../../i18n/render';
import { useLang } from '../../state/prefs';
import { Meter } from '../../ui/kit';
import { ActionRow, Section } from '../ActionRow';

export function PathPanel({ game: s }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const [allJobs, setAllJobs] = useState(false);
  const [allStudies, setAllStudies] = useState(false);
  const school = s.age >= 4 && s.age < 18 && !s.education.droppedOut;
  const cur = s.education.current;
  const jobs = CAREERS.filter((c) => c.id !== s.job?.career);
  const open = jobs.filter((c) => !jobBlock(s, c.id));
  const studies = PROGRAMS.filter((p) => !studyBlock(s, p.id));
  const def = s.job ? careerById(s.job.career) : null;
  return (
    <>
      {s.job && def && (
        <Section title={term(lang, `jobs.${s.job.career}.${s.job.level}`)}>
          <p className="num text-ash">{t('path.salary', { amount: money(lang, s.job.salary) })}, {t('path.since', { years: years(lang, Math.max(1, s.job.years)) })}</p>
          <ol className="my-4 flex gap-1" aria-label={t('path.ladder')}>
            {def.pay.map((_, i) => <li key={i} title={term(lang, `jobs.${s.job!.career}.${i}`)} className={`h-1 flex-1 ${i <= s.job!.level ? 'bg-(--accent)' : 'bg-ink/12'}`} />)}
          </ol>
          <div className="mb-4"><Meter label={t('path.performance')} value={s.job.performance} /></div>
          <ActionRow game={s} id="workhard" note={t('path.workhardNote')} />
          <ActionRow game={s} id="raise" />
          {s.age >= 60 && <ActionRow game={s} id="retire" confirm />}
          <ActionRow game={s} id="resign" confirm />
        </Section>
      )}
      {(school || cur) && (
        <Section title={cur ? term(lang, `programs.${cur.program}`) : t('path.school')}>
          {cur && <p className="mb-3 text-ash">{t('path.left', { years: years(lang, cur.yearsLeft), cost: money(lang, programById(cur.program).cost) })}</p>}
          <div className="mb-4 space-y-3"><Meter label={t('path.grades')} value={s.education.grades} /><Meter label={t('path.attendance')} value={s.education.attendance} /></div>
          <ActionRow game={s} id="study" />
          {cur && <ActionRow game={s} id="dropout" confirm />}
        </Section>
      )}
      {!s.job && !s.retired && s.age >= 60 && <Section title={t('path.pension')}><ActionRow game={s} id="retire" /></Section>}
      {s.retired && <Section title={t('standing.retired')}><p className="num text-ash">{t('path.pensionNow', { amount: money(lang, s.pension) })}</p></Section>}

      {s.age < 16 ? (
        <Section title={t('path.work')}><p className="text-ash">{t('path.tooYoung')}</p></Section>
      ) : (
        <Section title={t('path.work')} note={t('path.openJobs', { count: open.length })}>
          {(allJobs ? jobs : open).map((c) => <ActionRow key={c.id} game={s} id="apply" arg={c.id} label={`${term(lang, `careers.${c.id}`)}: ${term(lang, `jobs.${c.id}.0`)}`} note={t('path.range', { from: money(lang, c.pay[0]!), to: money(lang, c.pay[c.pay.length - 1]!) })} />)}
          <button className="btn btn-quiet mt-1 px-1" onClick={() => setAllJobs(!allJobs)}>{t(allJobs ? 'path.onlyOpen' : 'path.showClosed')}</button>
        </Section>
      )}
      {s.age >= 18 && !cur && (
        <Section title={t('path.study')} note={t('path.level', { level: term(lang, `levels.${s.education.level}`) })}>
          {(allStudies ? PROGRAMS.filter((p) => !s.education.done.some((d) => d.program === p.id)) : studies).map((p) => <ActionRow key={p.id} game={s} id="enrol" arg={p.id} label={term(lang, `programs.${p.id}`)} note={t('path.program', { years: years(lang, p.years), cost: money(lang, p.cost) })} />)}
          {!allStudies && !studies.length && <p className="text-ash">{t('path.noStudies')}</p>}
          <button className="btn btn-quiet mt-1 px-1" onClick={() => setAllStudies(!allStudies)}>{t(allStudies ? 'path.onlyOpen' : 'path.showClosed')}</button>
        </Section>
      )}
    </>
  );
}

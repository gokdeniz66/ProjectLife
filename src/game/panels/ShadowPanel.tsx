import { useTranslation } from 'react-i18next';
import { HITS, isLife, MISSIONS, PETTY, RACKETS, missionById } from '../../content/assets';
import { crimeRank, missionOdds } from '../../engine/core';
import { aliasOf, hitOdds, hitPay, hitsOf } from '../../engine/hitman';
import type { GameState } from '../../engine/types';
import { money, pack, term } from '../../i18n/render';
import { useLang } from '../../state/prefs';
import { Meter } from '../../ui/kit';
import { ActionRow, Fold, Section } from '../ActionRow';
import { Serve } from '../Stage';
import { TrapSection } from './TrapSection';

export function ShadowPanel({ game: s }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const c = s.crime;
  const rank = crimeRank(s);

  if (s.prison) {
    return (
      <>
        <Section title={t('prison.title')} note={isLife(s.prison.sentence) ? t('prison.life') : t('prison.left', { count: Math.max(1, Math.ceil(s.prison.yearsLeft)) })}>
          <div className="my-3 space-y-3"><Meter label={t('prison.behaviour')} value={s.prison.behaviour} /><Meter label={t('prison.respect')} value={s.prison.respect} /></div>
          {['p_study', 'p_work', 'p_call', 'p_appeal'].map((id) => <ActionRow key={id} game={s} id={id} {...(id === 'p_appeal' ? { note: money(lang, 4000) } : {})} />)}
          <Serve game={s} className="wide:hidden" />
        </Section>
      </>
    );
  }
  if (s.age < 10) return <p className="text-ash">{t('crime.child')}</p>;
  return (
    <>
      <p className="label">{t('crime.rank')}</p>
      <p className="display text-3xl">{t(`rank.${rank}`)}</p>
      <div className="mt-4 space-y-3"><Meter label={t('crime.rep')} value={c.rep} /><Meter label={t('crime.heat')} value={c.heat} tone="var(--color-blood)" /></div>
      <p className="num mt-3 text-sm text-ash">{t('crime.dirtyHeld', { amount: money(lang, c.dirty) })}{c.convictions.length ? ` ${t('crime.record', { count: c.convictions.length })}` : ''}</p>

      <div className="mt-5">
        {c.heat >= 3 && <ActionRow game={s} id="laylow" />}
        {c.dirty >= 500 && <ActionRow game={s} id="launder" note={t('crime.launderNote')} />}
        {c.rep >= 1 && !c.left && <ActionRow game={s} id="quitcrime" confirm />}
      </div>

      {c.gang ? (
        <Section title={c.gang.name} note={t(c.gang.leader ? 'crime.leads' : 'crime.member', { count: c.gang.members, rival: c.gang.rival })}>
          <div className="my-3 space-y-3"><Meter label={t('crime.loyalty')} value={c.gang.loyalty} /><Meter label={t('crime.territory')} value={c.gang.territory} /><Meter label={t('crime.tension')} value={c.gang.tension} tone="var(--color-blood)" /></div>
          <ActionRow game={s} id="treatcrew" note={money(lang, 2000)} />
          <ActionRow game={s} id="recruit" />
          <ActionRow game={s} id="expand" />
          <ActionRow game={s} id="truce" />
        </Section>
      ) : s.age >= 15 && (
        <Section title={t('crime.gang')}>
          <ActionRow game={s} id="joingang" />
          <ActionRow game={s} id="foundgang" note={money(lang, 20000)} />
        </Section>
      )}

      {s.flags.wanted && <p className="mt-5 border-l-2 border-blood pl-3 text-sm text-ink/85">{t('crime.wanted')}</p>}
      {s.age >= 18 && (c.rep >= 5 || c.trap) && <TrapSection game={s} />}
      {s.age >= 21 && (c.rep >= 20 || hitsOf(s) > 0) && !c.left && (
        <Fold id="contracts" open={hitsOf(s) > 0} title={t('crime.contracts')} note={hitsOf(s) ? t('crime.alias', { count: hitsOf(s), alias: term(lang, `alias.${aliasOf(s)}`) }) : t('crime.contractsNote')}>
          {HITS.map((h) => (
            <ActionRow key={h.id} game={s} id="contract" arg={h.id} label={term(lang, `targets.${h.id}`)}
              note={t('crime.contractNote', { amount: money(lang, hitPay(s, h.id)), pct: Math.round(hitOdds(s, h.id, 0) * 100) })} />
          ))}
        </Fold>
      )}
      {s.age >= 18 && (
        <Fold id="missions" open={rank >= 2} title={t('crime.missions')} note={t('crime.missionsNote')}>
          {MISSIONS.map((m) => (
            <ActionRow key={m.id} game={s} id="mission" arg={m.id} label={term(lang, `missions.${m.id}`)}
              note={<>{t('crime.missionNote', { stake: money(lang, missionById(m.id).stake), loot: money(lang, m.max), pct: Math.round(missionOdds(s, m.id, 0) * 100) })}</>} />
          ))}
        </Fold>
      )}
      {(rank >= 2 || c.rackets.length > 0) && (
        <Fold id="rackets" open={c.rackets.length > 0} title={t('crime.rackets')} note={t('crime.racketsNote')}>
          {RACKETS.map((r) => c.rackets.includes(r.id)
            ? <ActionRow key={r.id} game={s} id="closeracket" arg={r.id} label={`${term(lang, `rackets.${r.id}`)}: ${pack(lang).actions.closeracket![0]}`} note={t('crime.running')} />
            : <ActionRow key={r.id} game={s} id="racket" arg={r.id} label={term(lang, `rackets.${r.id}`)} note={`${t('crime.racketNote', { cost: money(lang, r.cost), income: money(lang, r.income) })}${r.front ? `, ${t('crime.front')}` : ''}`} />)}
        </Fold>
      )}
      <Fold id="petty" open={rank <= 2} title={t('crime.petty')} note={t('crime.pettyNote')}>
        {PETTY.map((p) => <ActionRow key={p.id} game={s} id={`petty_${p.id}`} note={t(p.good ? 'crime.upToName' : 'crime.upTo', { amount: money(lang, p.max) })} />)}
      </Fold>
    </>
  );
}

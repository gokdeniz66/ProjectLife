import { useTranslation } from 'react-i18next';
import { BUSINESSES, PROPERTIES } from '../../content/assets';
import { loanSize } from '../../engine/actions';
import { bizValue, equity, forecast, netWorth } from '../../engine/money';
import { nice } from '../../engine/rng';
import type { GameState, Lifestyle } from '../../engine/types';
import { money, moneyShort, term } from '../../i18n/render';
import { useGame } from '../../state/game';
import { useLang } from '../../state/prefs';
import { Meter, Segmented } from '../../ui/kit';
import { Curve } from '../../ui/Curve';
import { ActionRow, Section } from '../ActionRow';

function Line({ label, value, strong, tone }: { label: string; value: string; strong?: boolean; tone?: string | undefined }) {
  return <div className={`num flex justify-between gap-4 py-1.5 ${strong ? 'border-t rule mt-1 pt-2.5' : ''}`}><dt className={strong ? '' : 'text-ash'}>{label}</dt><dd className={tone}>{value}</dd></div>;
}

export function MoneyPanel({ game: s }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const setLifestyle = useGame((g) => g.setLifestyle);
  const f = forecast(s);
  const red = 'text-[#ea8377]';
  if (s.age < 16) {
    return <Section title={t('money.piggy')}><p className="display num text-4xl">{money(lang, s.cash)}</p><p className="mt-2 text-ash">{t('money.child')}</p></Section>;
  }
  return (
    <>
      <p className="label">{t('money.netWorth')}</p>
      <p className={`display num text-4xl ${netWorth(s) < 0 ? red : ''}`}>{money(lang, netWorth(s))}</p>
      {s.wealthLog.length > 3 && <div className="mt-3"><Curve values={s.wealthLog} format={(v) => moneyShort(lang, v)} label={t('money.curve')} height={74} /></div>}
      <dl className="mt-4">
        <Line label={t('money.cash')} value={money(lang, s.cash)} />
        {s.crime.dirty > 0 && <Line label={t('money.dirty')} value={money(lang, s.crime.dirty)} />}
        {s.invested > 0 && <Line label={t('money.invested')} value={money(lang, s.invested)} />}
        {s.properties.length > 0 && <Line label={t('money.property')} value={money(lang, equity(s))} />}
        {s.businesses.length > 0 && <Line label={t('money.business')} value={money(lang, bizValue(s))} />}
        {s.debt > 0 && <Line label={t('money.debt')} value={money(lang, -s.debt)} tone={red} />}
      </dl>
      {s.age >= 18 && (
        <>
          <Section title={t('money.year')}>
            <dl>
              <Line label={t('money.income')} value={money(lang, f.income)} />
              {f.benefit > 0 && <Line label={t('money.benefit')} value={money(lang, f.benefit)} />}
              <Line label={t('money.taxes')} value={money(lang, -f.taxes)} />
              <Line label={t('money.expenses')} value={money(lang, -f.expenses)} />
              <Line label={t('money.net')} value={money(lang, f.net)} strong tone={f.net < 0 ? red : 'text-sage'} />
            </dl>
          </Section>
          <Section title={t('money.lifestyle')}>
            <Segmented<Lifestyle> label={t('money.lifestyle')} value={s.lifestyle} onChange={setLifestyle} options={(['frugal', 'normal', 'luxury'] as const).map((id) => ({ id, label: t(`lifestyle.${id}`) }))} />
          </Section>
          <Section title={t('money.bank')}>
            {s.cash >= 500 && [0.25, 0.75].map((p) => <ActionRow key={p} game={s} id="invest" arg={String(p)} label={t('money.investPart', { amount: money(lang, Math.round(s.cash * p)) })} note={t('money.investNote')} />)}
            {s.invested > 0 && <ActionRow game={s} id="withdraw" arg="1" label={t('money.withdrawAll', { amount: money(lang, s.invested) })} />}
            {s.debt > 0 && <ActionRow game={s} id="repay" />}
            <ActionRow game={s} id="loan" label={t('money.borrow', { amount: money(lang, loanSize(s)) })} note={t('money.loanNote')} />
            {s.debt > 30000 && <ActionRow game={s} id="bankruptcy" confirm />}
          </Section>
          <Section title={t('money.homes')}>
            {s.properties.map((p) => (
              <div key={p.uid} className="border-t rule py-3">
                <p>{term(lang, `homes.${p.type}`).replace(/^./, (x) => x.toUpperCase())} <span className="text-sm text-ash">{t(p.rented ? 'money.rented' : 'money.livingHere')}</span></p>
                <p className="num text-sm text-ash">{t('money.worth', { amount: money(lang, p.value) })}{p.mortgage > 0 ? `, ${t('money.mortgage', { amount: money(lang, p.mortgage) })}` : ''}</p>
                <div className="mt-2 flex gap-2"><ActionRow compact game={s} id="rentout" arg={p.uid} {...(p.rented ? { label: t('money.moveIn') } : {})} /><ActionRow compact game={s} id="sell" arg={p.uid} confirm /></div>
              </div>
            ))}
            {PROPERTIES.map((p) => <ActionRow key={p.id} game={s} id="buy" arg={p.id} label={term(lang, `homes.${p.id}`).replace(/^./, (x) => x.toUpperCase())} note={t('money.priceDown', { price: money(lang, p.price), down: money(lang, p.price * 0.15) })} />)}
          </Section>
          <Section title={t('money.companies')}>
            {s.businesses.map((b) => (
              <div key={b.uid} className="border-t rule py-3">
                <p>{b.name} <span className="text-sm text-ash">{term(lang, `biz.${b.type}`)}</span></p>
                <p className="num mb-2 text-sm text-ash">{t('money.worth', { amount: money(lang, b.value) })}, {t('money.profit', { amount: money(lang, b.lastProfit) })}</p>
                <Meter label={t('money.quality')} value={b.quality} />
                <div className="mt-3 flex flex-wrap gap-2">
                  <ActionRow compact game={s} id="runbiz" arg={b.uid} />
                  <ActionRow compact game={s} id="growbiz" arg={b.uid} label={t('money.expand', { amount: money(lang, nice(b.value * 0.25)) })} />
                  {!b.manager && <ActionRow compact game={s} id="managebiz" arg={b.uid} />}
                  <ActionRow compact game={s} id="sellbiz" arg={b.uid} confirm />
                </div>
              </div>
            ))}
            {BUSINESSES.map((b) => <ActionRow key={b.id} game={s} id="startbiz" arg={b.id} label={t('money.start', { type: term(lang, `biz.${b.id}`) })} note={t('money.startCost', { amount: money(lang, b.cost) })} />)}
          </Section>
        </>
      )}
    </>
  );
}

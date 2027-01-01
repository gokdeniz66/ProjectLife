import { useTranslation } from 'react-i18next';
import { styleCost, tripCost } from '../../engine/actions';
import type { GameState } from '../../engine/types';
import { money, term } from '../../i18n/render';
import { useLang } from '../../state/prefs';
import { ActionRow, Section } from '../ActionRow';

export function SelfPanel({ game: s }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  return (
    <>
      {(s.illness || s.addiction > 20) && (
        <p className="mb-6 border-l-2 border-blood pl-3 text-[0.9375rem]">
          {s.illness && <span className="block">{t('self.ill', { illness: term(lang, `illness.${s.illness}`) })}</span>}
          {s.addiction > 20 && <span className="block">{t('self.addicted')}</span>}
        </p>
      )}
      <Section title={t('self.body')}>
        <ActionRow game={s} id="gym" note={t('self.gymNote')} />
        <ActionRow game={s} id="doctor" />
        <ActionRow game={s} id="style" note={money(lang, styleCost(s))} />
      </Section>
      <Section title={t('self.mind')}>
        <ActionRow game={s} id="rest" note={t('self.restNote')} />
        <ActionRow game={s} id="read" note={t('self.readNote')} />
        <ActionRow game={s} id="therapy" {...(s.age >= 18 ? { note: money(lang, 300) } : {})} />
      </Section>
      <Section title={t('self.out')}>
        <ActionRow game={s} id="meet" note={t('self.meetNote')} />
        <ActionRow game={s} id="date" />
        <ActionRow game={s} id="volunteer" note={t('self.volunteerNote')} />
        <ActionRow game={s} id="travel" note={money(lang, tripCost(s))} />
        <ActionRow game={s} id="gamble" note={t('self.gambleNote')} />
      </Section>
    </>
  );
}

import { useTranslation } from 'react-i18next';
import { SECURITY, TRAPS } from '../../content/assets';
import { cookFee } from '../../engine/actions';
import { crimeRank } from '../../engine/core';
import { raidChance, ripLoot, ripOdds, trapSize } from '../../engine/trap';
import type { GameState } from '../../engine/types';
import { money, pack, term } from '../../i18n/render';
import { useLang } from '../../state/prefs';
import { ActionRow, Fold } from '../ActionRow';

/** The trap house: what it is, what lies there, and everything that can be done with it. */
export function TrapSection({ game: s }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const trap = s.crime.trap;
  const next = TRAPS[trap ? trap.size + 1 : 0];
  const note = trap
    ? t('crime.trapState', { kind: term(lang, `traps.${trapSize(trap).id}`), city: trap.city, stock: money(lang, trap.stock), room: money(lang, trapSize(trap).room), pct: Math.round(raidChance(s) * 100) })
    : t('crime.trapNote');
  return (
    <Fold id="trap" title={t('crime.trap')} note={note} open={!!trap || crimeRank(s) >= 2}>
      {trap && (
        <>
          <ActionRow game={s} id="cook_self" note={t('crime.cookSelf')} />
          <ActionRow game={s} id="cook_hired" note={t('crime.cookHired', { cost: money(lang, cookFee(s)) })} />
          {(['street', 'regulars', 'bulk'] as const).map((how) => <ActionRow key={how} game={s} id={`sell_${how}`} note={t(`crime.${how}`)} />)}
          {SECURITY.filter((d) => !trap.secure.includes(d.id)).map((d) => <ActionRow key={d.id} game={s} id="trap_secure" arg={d.id} label={`${pack(lang).actions.trap_secure![0]}: ${term(lang, `secure.${d.id}`)}`} note={t('crime.trapCost', { cost: money(lang, d.cost) })} />)}
          {trap.secure.length > 0 && <p className="border-t rule py-3 text-sm text-ash">{t('crime.secured', { list: new Intl.ListFormat(lang, { type: 'conjunction' }).format(trap.secure.map((x) => term(lang, `secure.${x}`).toLowerCase())) })}</p>}
        </>
      )}
      {next && <ActionRow game={s} id="trap" label={trap ? pack(lang).actions.trap_bigger![0] : undefined} note={t('crime.trapNext', { kind: term(lang, `traps.${next.id}`), cost: money(lang, next.cost) })} />}
      <ActionRow game={s} id="rip" note={t('crime.rip', { amount: money(lang, ripLoot(s)[1]), pct: Math.round(ripOdds(s, 0) * 100) })} />
      {trap && <ActionRow game={s} id="trap_close" confirm />}
    </Fold>
  );
}

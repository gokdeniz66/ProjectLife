import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { actionBlock, costOf } from '../engine/actions';
import type { GameState } from '../engine/types';
import { pack } from '../i18n/render';
import { useGame } from '../state/game';
import { useLang } from '../state/prefs';
import { Confirm } from '../ui/kit';

interface Props { game: GameState; id: string; arg?: string; label?: string; note?: ReactNode; confirm?: boolean; onDone?: () => void; compact?: boolean }

/** One thing the player can do this year. When it is not possible it says why. */
export function ActionRow({ game, id, arg, label, note, confirm, onDone, compact }: Props) {
  const { t } = useTranslation();
  const lang = useLang();
  const act = useGame((s) => s.act);
  const outcome = useGame((s) => s.outcome);
  const [asking, setAsking] = useState(false);
  const block = outcome ? 'event' : actionBlock(game, id, arg);
  const cost = costOf(game, id);
  const name = label ?? pack(lang).actions[id]?.[0] ?? id;
  const go = () => { setAsking(false); act(id, arg); onDone?.(); };
  const why = block && block !== 'event' ? t(`block.${block}`) : null;
  const click = () => (confirm ? setAsking(true) : go());
  const dialog = confirm && <Confirm open={asking} title={name} body={t('game.confirmAction')} yes={name} onYes={go} onNo={() => setAsking(false)} />;
  if (compact) return <><button className="btn min-h-11 px-3.5 text-sm" disabled={!!block} title={why ?? undefined} onClick={click} data-act={id}>{name}</button>{dialog}</>;
  return (
    <>
      <button className="row" disabled={!!block} onClick={click} data-act={id} data-arg={arg}>
        <span className="min-w-0 flex-1">
          <span className="block leading-snug">{name}</span>
          {(note || why) && <span className="num mt-0.5 block text-sm text-ash">{why ? <span className="text-[#d9a08f]">{why}</span> : note}</span>}
        </span>
        {cost > 0 && <span className="flex shrink-0 gap-1" role="img" aria-label={t('game.costsTime', { count: cost })}>{Array.from({ length: cost }, (_, i) => <i key={i} className="size-1.5 rounded-full bg-(--accent)" />)}</span>}
      </button>
      {dialog}
    </>
  );
}

export function Section({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <section className="mt-8 first:mt-0">
      <h3 className="display text-xl">{title}</h3>
      {note && <p className="mb-2 mt-1 max-w-prose text-sm text-ash">{note}</p>}
      <div className="mt-2">{children}</div>
    </section>
  );
}

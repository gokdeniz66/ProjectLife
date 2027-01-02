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

/** Which folded parts are open; kept while the app runs, so a panel looks the same when you come back to it. */
const folds = new Map<string, boolean>();

/** A section that can be folded away, for panels with a lot on offer. */
export function Fold({ id, title, note, open, children }: { id: string; title: string; note?: string; open: boolean; children: ReactNode }) {
  const { t } = useTranslation();
  const [shown, setShown] = useState(folds.get(id) ?? open);
  const flip = () => { folds.set(id, !shown); setShown(!shown); };
  return (
    <section className="mt-6 border-t rule pt-5 first:mt-0">
      <button className="flex min-h-11 w-full items-center justify-between gap-4 text-left" aria-expanded={shown} onClick={flip} data-fold={id}>
        <span className="display text-xl">{title}</span>
        <span className="text-sm text-(--accent)">{t(shown ? 'crime.hide' : 'crime.show')}</span>
      </button>
      {note && <p className="num mb-2 mt-1 max-w-prose text-sm text-ash">{note}</p>}
      {shown && <div className="mt-2">{children}</div>}
    </section>
  );
}

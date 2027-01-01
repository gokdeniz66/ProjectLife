import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useApp, type Toast } from '../state/app';
import { useGame } from '../state/game';
import { Icon } from './icons';

function Item({ x }: { x: Toast }) {
  const { t } = useTranslation();
  const drop = useApp((s) => s.dropToast);
  useEffect(() => { const id = setTimeout(() => drop(x.id), x.tone === 'achievement' ? 4200 : 3600); return () => clearTimeout(id); }, [x, drop]);
  const ach = x.tone === 'achievement';
  return (
    <motion.li layout initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
      <button onClick={() => drop(x.id)} className={`flex min-h-12 w-full items-center gap-3 border bg-coal/95 px-4 py-2.5 text-left text-[0.9375rem] shadow-2xl shadow-black ${x.tone === 'bad' ? 'border-blood' : 'border-ink/18'}`}>
        {ach && <Icon name="star" className="shrink-0 text-(--accent)" />}
        {ach ? <span><span className="block text-sm text-ash">{t('toast.achievement')}</span>{t(`ach.${String(x.vars?.id)}.name`)}</span> : t(x.key, x.vars ?? {})}
      </button>
    </motion.li>
  );
}

export function Toasts() {
  const list = useApp((s) => s.toasts);
  // Film moments are never covered; messages wait, and then come one at a time.
  const film = useGame((s) => !!s.game && (s.game.cines.length > 0 || !s.game.alive));
  if (film) return null;
  return <ul aria-live="polite" className="pointer-events-none fixed inset-x-0 top-[max(0.75rem,env(safe-area-inset-top))] z-50 mx-auto flex w-full max-w-sm flex-col gap-2 px-4 *:pointer-events-auto"><AnimatePresence>{list.slice(0, 1).map((x) => <Item key={x.id} x={x} />)}</AnimatePresence></ul>;
}

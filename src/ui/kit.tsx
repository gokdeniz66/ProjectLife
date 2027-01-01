import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { LANGS } from '../i18n';
import { usePrefs } from '../state/prefs';
import { Icon } from './icons';

export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  const lang = usePrefs((s) => s.lang);
  const setLang = usePrefs((s) => s.setLang);
  return (
    <div role="radiogroup" aria-label={t('settings.language')} className="flex">
      {LANGS.map((l) => (
        <button
          key={l.id} role="radio" aria-checked={lang === l.id} aria-label={l.label} lang={l.id}
          onClick={() => { audio.play('tap'); void setLang(l.id); }}
          className={`flex min-h-11 items-center gap-2 border-b px-3 text-[0.9375rem] transition-colors ${lang === l.id ? 'border-(--accent) text-ink' : 'border-transparent text-ash hover:text-ink'}`}
        >
          <span aria-hidden="true">{l.flag}</span>
          {compact ? l.id.toUpperCase() : l.label}
        </button>
      ))}
    </div>
  );
}

export function SoundButtons() {
  const { t } = useTranslation();
  const p = usePrefs();
  return (
    <div className="flex">
      <button className="icon-btn" aria-pressed={!p.musicMuted} aria-label={t(p.musicMuted ? 'settings.musicOn' : 'settings.musicOff')} title={t(p.musicMuted ? 'settings.musicOn' : 'settings.musicOff')} onClick={() => p.set({ musicMuted: !p.musicMuted })}>
        <Icon name="music" slash={p.musicMuted} />
      </button>
      <button className="icon-btn" aria-pressed={!p.sfxMuted} aria-label={t(p.sfxMuted ? 'settings.sfxOn' : 'settings.sfxOff')} title={t(p.sfxMuted ? 'settings.sfxOn' : 'settings.sfxOff')} onClick={() => { p.set({ sfxMuted: !p.sfxMuted }); if (p.sfxMuted) setTimeout(() => audio.play('good'), 120); }}>
        <Icon name="sound" slash={p.sfxMuted} />
      </button>
    </div>
  );
}

export function Meter({ label, value, tone }: { label: string; value: number; tone?: string }) {
  const v = Math.round(value);
  const color = tone ?? (v < 25 ? 'var(--color-blood)' : 'var(--accent)');
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm"><span className="text-ash">{label}</span><span className="num">{v}</span></div>
      <div className="mt-1.5 h-[3px] bg-ink/10" role="meter" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full transition-[width] duration-700 ease-film" style={{ width: `${v}%`, background: color }} />
      </div>
    </div>
  );
}

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap border border-ink/15">
      {options.map((o) => (
        <button key={o.id} role="radio" aria-checked={value === o.id} onClick={() => { audio.play('tap'); onChange(o.id); }}
          className={`min-h-11 flex-1 whitespace-nowrap px-3.5 text-sm transition-colors ${value === o.id ? 'bg-ink/12 text-ink' : 'text-ash hover:text-ink'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={on} onClick={() => onChange(!on)} className="flex min-h-11 w-full items-center justify-between gap-4 text-left">
      <span>{label}</span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${on ? 'border-(--accent) bg-(--accent)/30' : 'border-ink/25'}`}>
        <span className={`absolute top-[3px] size-4 rounded-full transition-[left,background] ${on ? 'left-[23px] bg-(--accent)' : 'left-[3px] bg-ash'}`} />
      </span>
    </button>
  );
}

export function Slider({ label, value, onChange, onDone }: { label: string; value: number; onChange: (v: number) => void; onDone?: () => void }) {
  const id = useId();
  const pct = Math.round(value * 100);
  return (
    <div>
      <div className="flex justify-between"><label htmlFor={id}>{label}</label><span className="num text-ash">{pct}%</span></div>
      <input id={id} type="range" min={0} max={100} value={pct} style={{ '--fill': `${pct}%` } as React.CSSProperties} onChange={(e) => onChange(Number(e.target.value) / 100)} onPointerUp={onDone} onKeyUp={onDone} />
    </div>
  );
}

/** Bottom sheet on phones, centred dialog elsewhere. Traps focus through the native dialog element. */
export function Sheet({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useTranslation();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); audio.play('open'); }
    if (!open && d.open) d.close();
  }, [open]);
  if (!open) return null;
  return createPortal(
    <dialog ref={ref} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}
      className="rise m-auto mb-0 max-h-[88dvh] w-full max-w-xl overflow-y-auto border-t border-ink/15 bg-coal text-ink backdrop:bg-black/70 backdrop:backdrop-blur-[2px] sm:mb-auto sm:border">
      <div className="safe-b px-5 pt-4 sm:px-7">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="display text-2xl">{title}</h2>
          <button className="icon-btn -mr-2" onClick={onClose} aria-label={t('common.close')}><Icon name="close" /></button>
        </div>
        {children}
      </div>
    </dialog>, document.body);
}

export function Confirm({ open, title, body, yes, onYes, onNo }: { open: boolean; title: string; body: string; yes: string; onYes: () => void; onNo: () => void }) {
  const { t } = useTranslation();
  return (
    <Sheet open={open} title={title} onClose={onNo}>
      <p className="max-w-prose text-ash">{body}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3 pb-3">
        <button className="btn btn-quiet" onClick={onNo}>{t('common.cancel')}</button>
        <button className="btn btn-danger" onClick={onYes}>{yes}</button>
      </div>
    </Sheet>
  );
}

export function Reveal({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 0.7, 0.2, 1] }} className="overflow-hidden">
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Frame for the quieter pages: back button, title, content. */
export function Page({ title, onBack, children, aside }: { title: string; onBack: () => void; children: ReactNode; aside?: ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="safe-x safe-t safe-b mx-auto min-h-dvh max-w-6xl">
      <header className="flex items-center gap-2 pb-6 pt-2 sm:pb-10 sm:pt-6">
        <button className="icon-btn -ml-2.5" onClick={onBack} aria-label={t('common.back')}><Icon name="back" /></button>
        <h1 className="display text-3xl sm:text-5xl">{title}</h1>
        <div className="ml-auto">{aside}</div>
      </header>
      {children}
    </div>
  );
}

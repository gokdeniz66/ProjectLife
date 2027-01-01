import { useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { download } from '../share/share';
import { useApp } from '../state/app';
import { useGame } from '../state/game';
import { usePrefs, type Cinematics, type Motion, type Quality } from '../state/prefs';
import { LangSwitch, Page, Segmented, Slider, Toggle } from '../ui/kit';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border-t rule py-7 md:grid md:grid-cols-[14rem_1fr] md:gap-10"><h2 className="display mb-4 text-2xl md:mb-0">{title}</h2><div className="max-w-xl space-y-5">{children}</div></section>;
}

export function Settings() {
  const { t } = useTranslation();
  const p = usePrefs();
  const { go, saves, completed, exportText, importText } = useApp();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ bad: boolean; text: string } | null>(null);
  const count = saves.length + completed.length;

  const exportAll = () => {
    const day = new Date().toISOString().slice(0, 10);
    download(new Blob([exportText()], { type: 'application/json' }), `life-${day}.json`);
    setMsg({ bad: false, text: t('data.exported', { count }) });
  };
  const importFile = async (f: File | undefined) => {
    if (!f) return;
    const r = await importText(await f.text());
    if (typeof r === 'string') { audio.play('error'); setMsg({ bad: true, text: t(`data.bad.${r}`) }); return; }
    const added = r.saves.length + r.completed.length;
    audio.play(added ? 'good' : 'tap');
    setMsg({ bad: r.noRoom + r.skipped > 0, text: [added ? t('data.imported', { count: added }) : t('data.nothingNew'), r.noRoom ? t('data.noRoom', { count: r.noRoom }) : '', r.skipped ? t('data.skipped', { count: r.skipped }) : ''].filter(Boolean).join(' ') });
  };
  return (
    <Page title={t('home.settings')} onBack={() => go(useGame.getState().game ? 'game' : 'home')}>
      <Block title={t('settings.language')}><LangSwitch /></Block>
      <Block title={t('settings.sound')}>
        <Slider label={t('settings.music')} value={p.musicVol} onChange={(musicVol) => p.set({ musicVol, musicMuted: false })} />
        <Slider label={t('settings.sfx')} value={p.sfxVol} onChange={(sfxVol) => p.set({ sfxVol, sfxMuted: false })} onDone={() => audio.play('good')} />
        <Toggle label={t('settings.muteMusic')} on={p.musicMuted} onChange={(musicMuted) => p.set({ musicMuted })} />
        <Toggle label={t('settings.muteSfx')} on={p.sfxMuted} onChange={(sfxMuted) => p.set({ sfxMuted })} />
      </Block>
      <Block title={t('settings.picture')}>
        <div><p className="mb-2">{t('settings.quality')}</p><Segmented<Quality> label={t('settings.quality')} value={p.quality} onChange={(quality) => p.set({ quality })} options={(['auto', 'low', 'medium', 'high'] as const).map((id) => ({ id, label: t(`quality.${id}`) }))} /><p className="mt-2 text-sm text-ash">{t('settings.qualityNote')}</p></div>
        <div><p className="mb-2">{t('settings.motion')}</p><Segmented<Motion> label={t('settings.motion')} value={p.motion} onChange={(motion) => p.set({ motion })} options={(['system', 'full', 'reduced'] as const).map((id) => ({ id, label: t(`motion.${id}`) }))} /></div>
        <div><p className="mb-2">{t('settings.cinematics')}</p><Segmented<Cinematics> label={t('settings.cinematics')} value={p.cinematics} onChange={(cinematics) => p.set({ cinematics })} options={(['full', 'short', 'off'] as const).map((id) => ({ id, label: t(`cinematics.${id}`) }))} /></div>
      </Block>
      <Block title={t('data.title')}>
        <p className="text-ash">{t('data.local')}</p>
        <div className="flex flex-wrap gap-3">
          <button className="btn" disabled={!count} onClick={exportAll} data-export>{t('data.export')}</button>
          <button className="btn" onClick={() => file.current?.click()}>{t('data.import')}</button>
          <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { void importFile(e.target.files?.[0]); e.target.value = ''; }} data-import />
        </div>
        {msg && <p role="status" className={`border-l-2 pl-3 ${msg.bad ? 'border-blood' : 'border-sage'}`}>{msg.text}</p>}
      </Block>
      <Block title={t('credits.title')}>
        <p className="text-ash">{t('credits.body')}</p>
        <p className="text-ash">{t('credits.fonts')}</p>
        <p className="text-sm text-smoke">React, Vite, Tailwind CSS, Framer Motion, GSAP, Three.js, React Three Fiber, Drei, i18next, Zustand, idb</p>
      </Block>
    </Page>
  );
}

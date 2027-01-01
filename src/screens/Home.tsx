import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { CityBackdrop } from '../scenes/CityBackdrop';
import { useApp, type Screen } from '../state/app';
import { useGame } from '../state/game';
import { LangSwitch, SoundButtons } from '../ui/kit';

export function Home() {
  const { t } = useTranslation();
  const { go, saves, lastSlot, completed } = useApp();
  const resume = useGame((s) => s.resume);
  const last = saves.find((r) => r.slot === lastSlot) ?? [...saves].sort((a, b) => b.state.updatedAt - a.state.updatedAt)[0];
  const cont = () => { if (last && resume(last.slot)) { audio.play('choice'); go('game'); } };
  const to = (s: Screen) => () => { audio.play('tap'); go(s); };
  const items: { key: string; note?: string; on: () => void; off?: boolean }[] = [
    { key: 'continue', note: last ? t('home.continueNote', { name: last.state.name, count: last.state.age }) : t('home.noLife'), on: cont, off: !last },
    { key: 'new', on: to('new') },
    { key: 'lives', ...(completed.length + saves.length ? { note: String(completed.length + saves.length) } : {}), on: to('lives') },
    { key: 'stats', on: to('stats') },
    { key: 'achievements', on: to('achievements') },
    { key: 'settings', on: to('settings') },
  ];
  if (!last) items.push(items.shift()!), items.splice(1, 0, items.pop()!);
  return (
    <main className="relative min-h-dvh overflow-hidden">
      <div className="fixed inset-0"><CityBackdrop /></div>
      <div className="fixed inset-0 bg-gradient-to-t from-night via-night/55 via-50% to-night/20 wide:bg-gradient-to-r wide:from-night/92 wide:via-night/45 wide:to-transparent" />
      <div className="safe-x safe-t safe-b relative flex min-h-dvh flex-col wide:px-[clamp(3rem,7vw,9rem)]">
        <div className="flex items-center justify-end gap-2 pt-1"><LangSwitch compact /><SoundButtons /></div>
        <div className="mt-auto flex flex-col pb-4 pt-[18dvh] short:flex-row short:items-end short:justify-between short:gap-10 short:pt-2 wide:my-auto wide:pt-0">
          <h1 className="display rise select-none leading-[0.82]">
            <span className="block text-[clamp(5.5rem,27vw,13.5rem)] font-light tracking-[-0.055em] short:text-8xl wide:text-[clamp(8rem,min(17vw,30dvh),17rem)]">LIFE</span>
            <span className="ml-[0.18em] mt-[0.35em] block text-[clamp(1.6rem,7vw,3.2rem)] font-light italic text-(--accent) short:text-3xl">your story</span>
          </h1>
          <nav aria-label={t('home.menu')} className="mt-8 w-full max-w-md short:mt-0 short:grid short:max-w-lg short:grid-cols-2 short:gap-x-6 wide:mt-[6dvh]">
            {items.map((x, i) => (
              <button key={x.key} className="row rise min-h-[3.35rem] short:min-h-11 short:py-1" style={{ animationDelay: `${220 + i * 70}ms` }} disabled={x.off} onClick={x.on} data-menu={x.key}>
                <span className={`flex-1 ${i === 0 ? 'display text-[1.7rem] leading-tight short:text-xl' : 'text-[1.0625rem]'}`}>{t(`home.${x.key}`)}</span>
                {x.note && <span className="num text-sm text-ash">{x.note}</span>}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </main>
  );
}

import type { TFunction } from 'i18next';
import type { Report } from '../engine/report';
import { money, moneyShort, pack, term, type Lang } from '../i18n/render';
import { glow, group, stars, vertical } from '../scenes/kit';

export function download(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

export function shareText(t: TFunction, lang: Lang, r: Report): string {
  const [name, line] = pack(lang).archetypes[r.archetype];
  return [
    `LIFE: YOUR STORY`, '',
    `${r.name} (${r.born}–${r.born + r.age})`, `${name}. ${line}`, '',
    t('share.age', { count: r.age, cause: term(lang, `causes.${r.cause}`) }),
    t('share.wealth', { amount: money(lang, r.netWorth), peak: money(lang, r.peakWealth) }),
    ...(r.topJob ? [t('share.job', { job: term(lang, `jobs.${r.topJob.career}.${r.topJob.level}`) })] : []),
    t('share.family', { marriages: r.marriages, children: r.children }),
    ...(r.prisonYears ? [t('share.prison', { count: r.prisonYears })] : []),
    t('share.score', { score: r.score }),
  ].join('\n');
}

/** A portrait poster of the life, drawn locally. */
export async function poster(t: TFunction, lang: Lang, r: Report): Promise<Blob> {
  await document.fonts.ready;
  const W = 1080;
  const H = 1350;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  const serif = '"Newsreader Variable", Georgia, serif';
  const sans = '"Hanken Grotesk Variable", sans-serif';
  const sea = 560;
  vertical(g, 0, 0, W, sea, [[0, '#0b0d14'], [0.55, '#2a2b39'], [0.9, '#8b7468'], [1, '#d8b18a']]);
  let k = r.age * 7 + 3;
  stars(g, () => { k = (k * 16807) % 2147483647; return k / 2147483647; }, W, 320, 120);
  glow(g, W / 2, sea, 560, '#ffe3bd', 0.5);
  g.fillStyle = '#fff0d6';
  g.beginPath();
  g.arc(W / 2, sea, 46, Math.PI, 0);
  g.fill();
  vertical(g, 0, sea, W, H - sea, [[0, '#3c373d'], [0.2, '#15161c'], [0.4, '#0a0b0e'], [1, '#0a0b0e']]);
  group(g, W / 2 - 230, sea + 78, 230, [Math.max(3, r.age)], '#ffe3bd');
  g.fillStyle = '#ece7df';
  g.textAlign = 'left';
  const fit = (text: string, size: number, max: number, font: string, weight = 400) => {
    let s = size;
    do { g.font = `${weight} ${s}px ${font}`; s -= 2; } while (g.measureText(text).width > max && s > 20);
    return text;
  };
  g.fillText(fit(r.name, 104, W - 160, serif), 80, 770);
  g.fillStyle = '#e9a15b';
  g.font = `400 40px ${serif}`;
  g.fillText(`${r.born}–${r.born + r.age}`, 80, 828);
  const [name, line] = pack(lang).archetypes[r.archetype];
  g.fillStyle = '#ece7df';
  g.fillText(fit(name, 50, W - 160, serif), 80, 912);
  g.fillStyle = '#b9b4aa';
  g.font = `italic 400 34px ${serif}`;
  wrap(g, line, 80, 962, W - 160, 44);
  const facts: [string, string][] = [
    [t('report.age'), String(r.age)], [t('report.peak'), moneyShort(lang, r.peakWealth)], [t('report.children'), String(r.children)], [t('report.score'), `${r.score}/100`],
  ];
  facts.forEach(([label, v], i) => {
    const x = 80 + i * 236;
    g.fillStyle = 'rgba(236,231,223,.2)';
    g.fillRect(x, 1090, 200, 1);
    g.fillStyle = '#ece7df';
    fit(v, 54, 200, serif);
    g.fillText(v, x, 1158);
    g.fillStyle = '#a5a198';
    fit(label, 24, 200, sans);
    g.fillText(label, x, 1196);
  });
  g.fillStyle = '#ece7df';
  g.font = `300 44px ${serif}`;
  g.fillText('LIFE', 80, 1286);
  g.fillStyle = '#e9a15b';
  g.font = `italic 300 30px ${serif}`;
  g.fillText('your story', 180, 1286);
  return new Promise((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error('canvas'))), 'image/png'));
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  let line = '';
  for (const w of text.split(' ')) {
    if (g.measureText(line + w).width > max) { g.fillText(line.trim(), x, y); line = ''; y += lh; }
    line += `${w} `;
  }
  g.fillText(line.trim(), x, y);
}

export type ShareResult = 'shared' | 'copied' | 'saved' | 'cancelled' | 'failed';

async function copy(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    // Plain http or an older browser: fall back to a hidden field.
    const a = document.createElement('textarea');
    a.value = text;
    a.style.cssText = 'position:fixed;opacity:0';
    document.body.append(a);
    a.select();
    const ok = document.execCommand('copy');
    a.remove();
    return ok;
  }
}

/** The system share sheet where there is one, otherwise the clipboard. */
export async function shareLife(text: string, image?: Blob): Promise<ShareResult> {
  const files = image ? [new File([image], 'life.png', { type: 'image/png' })] : undefined;
  if (navigator.share) {
    try {
      await navigator.share(files && navigator.canShare?.({ files }) ? { text, files } : { text });
      return 'shared';
    } catch (e) { if ((e as DOMException).name === 'AbortError') return 'cancelled'; }
  }
  return (await copy(text)) ? 'copied' : 'failed';
}
export const copyText = async (text: string): Promise<ShareResult> => ((await copy(text)) ? 'copied' : 'failed');

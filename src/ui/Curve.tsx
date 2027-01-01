import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

/** A single line over a lifetime, one point per year. Hover or drag to read a year. */
export function Curve({ values, format, label, height = 120, color = 'var(--accent)', band }: { values: number[]; format: (v: number) => string; label: string; height?: number; color?: string; band?: [number, number] }) {
  const { t } = useTranslation();
  const id = useId();
  const [at, setAt] = useState<number | null>(null);
  const W = 600;
  const lo = band ? band[0] : Math.min(0, ...values);
  const hi = band ? band[1] : Math.max(1, ...values);
  const x = (i: number) => (i / Math.max(1, values.length - 1)) * W;
  const y = (v: number) => height - 4 - ((v - lo) / (hi - lo || 1)) * (height - 10);
  const d = values.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const i = at ?? values.length - 1;
  const read = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(values.length - 1, Math.round(((e.clientX - r.left) / r.width) * (values.length - 1)))));
  };
  return (
    <figure>
      <figcaption className="num flex justify-between text-sm text-ash"><span>{label}</span><span>{t('game.ageLong', { count: i })}: <span className="text-ink">{format(values[i] ?? 0)}</span></span></figcaption>
      <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" className="mt-2 block w-full touch-pan-y" style={{ height }} role="img" aria-label={`${label}: ${format(values[0] ?? 0)} – ${format(values[values.length - 1] ?? 0)}`} onPointerMove={read} onPointerDown={read} onPointerLeave={() => setAt(null)}>
        <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".28" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
        <path d={`${d}L${W} ${y(lo)}L0 ${y(lo)}Z`} fill={`url(#${id})`} />
        {lo < 0 && <line x1="0" x2={W} y1={y(0)} y2={y(0)} stroke="var(--line-strong)" vectorEffect="non-scaling-stroke" />}
        <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        {at !== null && <line x1={x(at)} x2={x(at)} y1="0" y2={height} stroke="var(--color-ink)" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />}
      </svg>
    </figure>
  );
}

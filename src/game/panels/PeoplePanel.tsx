import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { giftCost } from '../../engine/actions';
import type { Character, GameState, Memory } from '../../engine/types';
import { fullName, kin, money, pack } from '../../i18n/render';
import { useLang } from '../../state/prefs';
import { Icon } from '../../ui/icons';
import { Meter, Reveal } from '../../ui/kit';
import { ActionRow, Section } from '../ActionRow';

const GROUPS: [string, Character['kind'][]][] = [
  ['love', ['partner', 'spouse']],
  ['family', ['child', 'mother', 'father', 'sibling', 'grandchild', 'grandparent']],
  ['friends', ['friend', 'mentor']],
  ['work', ['boss', 'colleague', 'bizpartner']],
  ['shadow', ['contact', 'rival', 'inmate']],
  ['past', ['ex', 'acquaintance']],
];

function memoryText(lang: 'nl' | 'en', m: Memory, born: string) {
  if (m.e === 'born') return born;
  const p = pack(lang);
  // Titles may contain names of others present; those are not stored with a memory, so strip what cannot be filled.
  const raw = p.events[m.e]?.t ?? p.actions[m.e]?.[0] ?? '';
  return raw.includes('{{') ? p.events[m.e]?.c[m.c ?? '']?.[0].replace(/\{\{\w+\}\}/g, '…') ?? '' : raw;
}

function Person({ c, s, open, onToggle }: { c: Character; s: GameState; open: boolean; onToggle: () => void }) {
  const { t } = useTranslation();
  const lang = useLang();
  const status = !c.alive ? t('people.passed', { age: c.diedAtAge ?? s.age }) : c.away ? t(`people.${c.away}`) : c.estranged ? t('people.estranged') : null;
  const tone = c.rel < 25 ? 'var(--color-blood)' : c.rel >= 65 ? 'var(--color-sage)' : 'var(--accent)';
  return (
    <div className="border-t rule">
      <button className="flex min-h-14 w-full items-center gap-3 py-2 text-left" aria-expanded={open} onClick={onToggle} data-person={c.kind}>
        <span className={`display grid size-10 shrink-0 place-items-center border text-lg ${c.alive ? '' : 'opacity-50'}`} style={{ borderColor: c.alive ? tone : 'var(--line)' }} aria-hidden="true">{c.first[0]}</span>
        <span className="min-w-0 flex-1">
          <span className={`block truncate ${c.alive ? '' : 'text-ash'}`}>{fullName(c)}</span>
          <span className="num block truncate text-sm text-ash">{kin(lang, c)}{c.alive ? `, ${c.age}` : ''}{status ? `, ${status}` : ''}</span>
        </span>
        {c.alive && <span className="num w-8 text-right text-sm" style={{ color: tone }}>{Math.round(c.rel)}</span>}
        <Icon name="next" size={16} className={`shrink-0 text-smoke transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>
      <Reveal show={open}>
        <div className="pb-5 pl-1">
          <p className="text-sm text-ash">{c.traits.map((x) => t(`trait.${x}`)).join(', ')}. {c.metAge <= 0 ? t('people.always') : t('people.since', { age: c.metAge })}</p>
          {c.alive && <div className="mt-3"><Meter label={t('people.bond')} value={c.rel} tone={tone} /></div>}
          {c.memories.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-ash">{t('people.memories')}</p>
              <ul className="mt-1 space-y-1 text-[0.9375rem]">
                {c.memories.slice(-4).reverse().map((m, i) => {
                  const text = memoryText(lang, m, t('people.born'));
                  return text && <li key={i} className="flex gap-2"><span className="num w-7 shrink-0 text-ash">{m.age}</span><span className={m.tone > 0 ? '' : 'text-[#e0a39a]'}>{text}</span></li>;
                })}
              </ul>
            </div>
          )}
          {c.alive && !s.prison && !c.away && (
            <div className="mt-4 flex flex-wrap gap-2">
              {['time', 'deeptalk', 'gift', ...(c.rel < 50 ? ['apologise'] : []), 'askmoney', ...(c.kind === 'partner' ? ['propose', 'movein'] : []), ...(c.kind === 'partner' || c.kind === 'spouse' ? ['trychild'] : []), 'argue', ...(c.kind === 'partner' || c.kind === 'spouse' ? ['breakup'] : [])]
                .filter((id) => id !== 'askmoney' || ['mother', 'father', 'sibling', 'grandparent', 'child'].includes(c.kind))
                .map((id) => <ActionRow key={id} compact game={s} id={id} arg={c.id} confirm={id === 'breakup'} {...(id === 'gift' ? { label: `${pack(lang).actions.gift![0]} (${money(lang, giftCost(s))})` } : id === 'breakup' && c.kind === 'spouse' ? { label: t('people.divorce') } : {})} />)}
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}

export function PeoplePanel({ game: s }: { game: GameState }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState<string | null>(null);
  const [more, setMore] = useState(false);
  const list = useMemo(() => Object.values(s.chars), [s.chars]);
  const passed = list.filter((c) => !c.alive && c.rel >= 30);
  const show = (c: Character) => <Person key={c.id} c={c} s={s} open={open === c.id} onToggle={() => setOpen(open === c.id ? null : c.id)} />;
  return (
    <>
      {GROUPS.map(([key, kinds]) => {
        const people = list.filter((c) => c.alive && kinds.includes(c.kind)).sort((a, b) => kinds.indexOf(a.kind) - kinds.indexOf(b.kind) || b.rel - a.rel);
        if (!people.length) return null;
        const cut = key === 'past' && !more ? people.slice(0, 4) : people;
        return (
          <Section key={key} title={t(`people.${key}`)}>
            {cut.map(show)}
            {cut.length < people.length && <button className="btn btn-quiet mt-1 px-1" onClick={() => setMore(true)}>{t('common.showAll', { count: people.length })}</button>}
          </Section>
        );
      })}
      {passed.length > 0 && <Section title={t('people.gone')}>{passed.map(show)}</Section>}
    </>
  );
}

import { useTranslation } from 'react-i18next';
import { ACHIEVEMENTS } from '../content/achievements';
import { useApp } from '../state/app';
import { Icon } from '../ui/icons';
import { Page } from '../ui/kit';

const GROUPS = ['life', 'love', 'work', 'money', 'crime', 'end'] as const;

export function Achievements() {
  const { t } = useTranslation();
  const { go, unlocked } = useApp();
  return (
    <Page title={t('home.achievements')} onBack={() => go('home')} aside={<span className="num text-lg text-ash">{t('ach.count', { n: Object.keys(unlocked).length, total: ACHIEVEMENTS.length })}</span>}>
      <div className="space-y-12">
        {GROUPS.map((g) => (
          <section key={g}>
            <h2 className="display text-2xl">{t(`ach.group.${g}`)}</h2>
            <ul className="mt-3 grid border-b rule sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
              {ACHIEVEMENTS.filter((a) => a.group === g).map((a) => {
                const who = unlocked[a.id];
                return (
                  <li key={a.id} className="flex gap-4 border-t rule py-4">
                    <Icon name={who ? 'star' : 'lock'} className={`mt-0.5 shrink-0 ${who ? 'text-(--accent)' : 'text-smoke'}`} />
                    <div><p className={who ? '' : 'text-ash'}>{t(`ach.${a.id}.name`)}</p><p className="text-sm text-ash">{t(`ach.${a.id}.desc`)}</p>{who && <p className="mt-1 text-sm text-(--accent)">{t('ach.by', { name: who })}</p>}</div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}

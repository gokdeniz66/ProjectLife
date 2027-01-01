import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { registerPack, type Lang, type StoryPack } from './render';

export const LANGS: { id: Lang; label: string; flag: string }[] = [
  { id: 'nl', label: 'Nederlands', flag: '🇳🇱' },
  { id: 'en', label: 'English', flag: '🇬🇧' },
];

/** Each language is its own chunk. To add one: add a folder in locales/, a line here and a line in LANGS. */
const LOADERS: Record<Lang, () => Promise<{ ui: object; story: StoryPack }>> = {
  nl: () => import('./locales/nl'),
  en: () => import('./locales/en'),
};

const loaded = new Set<Lang>();
async function load(lang: Lang) {
  if (loaded.has(lang)) return;
  const mod = await LOADERS[lang]();
  registerPack(lang, mod.story);
  i18next.addResourceBundle(lang, 'translation', mod.ui, true, true);
  loaded.add(lang);
}

export async function initI18n(lang: Lang) {
  await i18next.use(initReactI18next).init({
    lng: lang, fallbackLng: 'en', resources: {}, interpolation: { escapeValue: false }, returnNull: false,
  });
  await load(lang);
  await i18next.changeLanguage(lang);
  document.documentElement.lang = lang;
}

/** Swaps every text on screen. The running life only stores ids, so it is untouched. */
export async function switchLanguage(lang: Lang) {
  await load(lang);
  await i18next.changeLanguage(lang);
  document.documentElement.lang = lang;
}

export const guessLanguage = (): Lang => (navigator.language.toLowerCase().startsWith('nl') ? 'nl' : 'en');

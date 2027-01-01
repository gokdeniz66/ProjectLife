import { createRoot } from 'react-dom/client';
import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource-variable/newsreader/opsz-italic.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import './index.css';
import { App } from './App';
import { guessLanguage, initI18n } from './i18n';
import { applyAudio, applyMotion, usePrefs } from './state/prefs';

applyMotion();
applyAudio();
void initI18n(usePrefs.getState().lang ?? guessLanguage()).then(() => {
  createRoot(document.getElementById('root')!).render(<App />);
});

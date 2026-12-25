import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import { ko, en } from './languages';

i18n.on('languageChanged', language => {
  document.documentElement.lang = i18n.resolvedLanguage ?? language;
});

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ['en', 'ko'],
    fallbackLng: {
      'ko-KR': ['ko'],
      'en-US': ['en'],
      default: ['en'],
    },
    interpolation: {
      escapeValue: false,
    },
    resources: {
      ko: { translation: ko },
      en: { translation: en },
    },
  });

export default i18n;

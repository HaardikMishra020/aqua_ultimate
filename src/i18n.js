import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from './locales/en/translation.json';
import hiTranslation from './locales/hi/translation.json';
import teTranslation from './locales/te/translation.json';
import taTranslation from './locales/ta/translation.json';
import guTranslation from './locales/gu/translation.json';
import bnTranslation from './locales/bn/translation.json';

// Revamp copy ships in English first. Locale files contain the same namespace so
// translators can fill it incrementally without changing component code.
const withEnglishRevamp = (translation) => ({
  ...translation,
  revamp: {
    ...enTranslation.revamp,
    ...translation.revamp,
  },
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      hi: { translation: withEnglishRevamp(hiTranslation) },
      te: { translation: withEnglishRevamp(teTranslation) },
      ta: { translation: withEnglishRevamp(taTranslation) },
      gu: { translation: withEnglishRevamp(guTranslation) },
      bn: { translation: withEnglishRevamp(bnTranslation) },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    detection: { order: [] },
  });

export default i18n;

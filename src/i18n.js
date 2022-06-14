import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
// don't want to use this?
// have a look at the Quick start guide 
// for passing in lng and translations on init

import translation_deCH from './locales/de-CH.json';
import translation_enUS from './locales/en-US.json';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: 'de-CH',
    fallbackLng : 'de-CH',
    debug: true,

    resources: {
      'en-US': { translation: translation_enUS },
      'de-CH': { translation: translation_deCH },
    },

    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    }
  });


export default i18n;
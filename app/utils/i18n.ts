import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Localization from 'expo-localization';

import en from '../locales/en/translation.json';
import tr from '../locales/tr/translation.json';
import ar from '../locales/ar/translation.json';
import fr from '../locales/fr/translation.json';
import ur from '../locales/ur/translation.json';

const resources = {
  en: { translation: en },
  tr: { translation: tr },
  ar: { translation: ar },
  fr: { translation: fr },
  ur: { translation: ur },
};

const initI18n = async () => {
  const savedLanguage = await AsyncStorage.getItem('appLanguage');
  const deviceLanguage = Localization.getLocales()[0]?.languageCode;

  i18n.use(initReactI18next).init({
    resources,
    lng: savedLanguage || deviceLanguage || 'tr',
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
};

initI18n();
export default i18n;

import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "expo-localization";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { languages } from "../locales";

const config = {
  SUPPORTED_LANGUAGES: Object.keys(languages),
  DEFAULT_LANGUAGE: "en",
  APP_LANGUAGE: "APP_LANGUAGE",
};

const getDeviceLanguage = () => {
  const locales = getLocales();
  return locales?.[0]?.languageCode || config.DEFAULT_LANGUAGE;
};

const initialLang = config.SUPPORTED_LANGUAGES.includes(getDeviceLanguage())
  ? getDeviceLanguage()
  : config.DEFAULT_LANGUAGE;

i18next.use(initReactI18next).init({
  resources: languages,
  lng: initialLang,
  fallbackLng: config.DEFAULT_LANGUAGE,
  interpolation: {
    escapeValue: false,
  },
});

export const changeLanguage = async (lang) => {
  try {
    if (!config.SUPPORTED_LANGUAGES.includes(lang)) return;
    await i18next.changeLanguage(lang);
    await AsyncStorage.setItem(config.APP_LANGUAGE, lang);
  } catch (e) {
    console.log("Language change error", e);
  }
};

export const loadLanguage = async () => {
  try {
    const saved = await AsyncStorage.getItem(config.APP_LANGUAGE);
    if (saved) {
      await i18next.changeLanguage(saved);
    }
  } catch (e) {
    console.log("Load language error", e);
  }
};

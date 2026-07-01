import ka from '../../locales/ka.json';
import en from '../../locales/en.json';
import { Locale, Dictionary } from '@/types/i18n';

const dictionaries: Record<Locale, Dictionary> = {
  ka: ka as Dictionary,
  en: en as Dictionary,
};

export const getDictionary = (locale: Locale): Dictionary => {
  return dictionaries[locale] || dictionaries.ka;
};

export const defaultLocale: Locale = 'ka';
export const locales: Locale[] = ['ka', 'en'];
export const localeNames: Record<Locale, string> = {
  ka: 'ქართული',
  en: 'English',
};

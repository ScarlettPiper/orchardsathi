import en from './en.js';
import hi from './hi.js';
import ur from './ur.js';
import ks from './ks.js';

export const LOCALES = {
  en: {
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    dir: 'ltr',
    fontClass: 'font-sans',
    translations: en,
  },
  hi: {
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    dir: 'ltr',
    fontClass: 'font-devanagari',
    translations: hi,
  },
  ur: {
    name: 'Urdu',
    nativeName: 'اردو',
    flag: '🇵🇰',
    dir: 'rtl',
    fontClass: 'font-urdu',
    translations: ur,
  },
  ks: {
    name: 'Kashmiri',
    nativeName: 'کٲشُر',
    flag: '🍎',
    dir: 'rtl',
    fontClass: 'font-kashmiri',
    translations: ks,
  },
};

export default LOCALES;

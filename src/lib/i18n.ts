export type Locale = 'de' | 'en';

const KEY = 'klammer-auf-sprache';
const isLocale = (value: unknown): value is Locale => value === 'de' || value === 'en';

/** German unless `?lang=` or an earlier choice says otherwise. The browser language is ignored on purpose. */
function initial(): Locale {
  // Workers get their language with every request, see serve.ts
  if (typeof document === 'undefined') return 'de';
  const wanted = new URLSearchParams(location.search).get('lang');
  try {
    if (isLocale(wanted)) localStorage.setItem(KEY, wanted);
    const stored = wanted ?? localStorage.getItem(KEY);
    return isLocale(stored) ? stored : 'de';
  } catch {
    // Storage is blocked: the address still works
    return isLocale(wanted) ? wanted : 'de';
  }
}

/** Fixed while the page is open, switching languages loads it again */
export let locale = initial();
export const setLocale = (value: Locale) => (locale = value);

/** Both languages side by side, so neither can be forgotten */
export const t = <T>(de: T, en: T): T => (locale === 'de' ? de : en);

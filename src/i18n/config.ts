export type Locale = 'fa' | 'en';

export const defaultLocale: Locale = 'fa';

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return 'en';
  }
  return 'fa';
}

export function getDir(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'fa' ? 'rtl' : 'ltr';
}

export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized.startsWith('/webmail')) return normalized;

  const stripped = normalized.replace(/^\/en(?=\/|$)/, '') || '/';
  if (locale === 'fa') {
    return stripped;
  }
  return stripped === '/' ? '/en' : `/en${stripped}`;
}

export function switchLocalePath(currentPath: string, targetLocale: Locale): string {
  return localizePath(currentPath || '/', targetLocale);
}

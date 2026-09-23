/**
 * Locale registry for the tri-lingual site (English · Russian · Arabic).
 *
 * URLs: English lives at the root (`/`, `/projects/x`) so existing links and
 * search rankings are untouched; the other locales are prefixed (`/ru`, `/ar`).
 */
export const locales = ["en", "ru", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Locales that get a URL prefix (everything except the default). */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale) as Exclude<Locale, "en">[];

export const localeMeta: Record<
  Locale,
  { label: string; native: string; short: string; dir: "ltr" | "rtl"; htmlLang: string; ogLocale: string }
> = {
  en: { label: "English", native: "English", short: "EN", dir: "ltr", htmlLang: "en", ogLocale: "en_US" },
  ru: { label: "Russian", native: "Русский", short: "RU", dir: "ltr", htmlLang: "ru", ogLocale: "ru_RU" },
  ar: { label: "Arabic", native: "العربية", short: "AR", dir: "rtl", htmlLang: "ar", ogLocale: "ar_AR" },
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return localeMeta[locale].dir;
}

/**
 * Build an in-site href for a locale.
 * `localePath("ru", "/projects/foo")` → `/ru/projects/foo`
 * `localePath("en", "/projects/foo")` → `/projects/foo`
 */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}

/** Strip a leading `/ru` or `/ar` from a pathname, returning the locale-less path. */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
  const segments = pathname.split("/").filter(Boolean);
  if (isLocale(segments[0]) && segments[0] !== defaultLocale) {
    return { locale: segments[0], path: `/${segments.slice(1).join("/")}`.replace(/\/$/, "") || "/" };
  }
  return { locale: defaultLocale, path: pathname.replace(/\/$/, "") || "/" };
}

/** Same page, different language — used by the header language switcher. */
export function switchLocaleHref(pathname: string, target: Locale): string {
  const { path } = stripLocale(pathname);
  return localePath(target, path);
}

/** `alternates.languages` map for Next.js metadata (hreflang tags). */
export function languageAlternates(path = "/"): Record<string, string> {
  return {
    en: localePath("en", path),
    ru: localePath("ru", path),
    ar: localePath("ar", path),
    "x-default": localePath("en", path),
  };
}

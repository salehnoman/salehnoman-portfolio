import type { Locale } from "./i18n";
import { defaultLocale } from "./i18n";

import en from "@/content/i18n/en.json";
import ru from "@/content/i18n/ru.json";
import ar from "@/content/i18n/ar.json";

export type Dict = typeof en;

/** Any key a translation hasn't covered falls back to the English string. */
function withFallback(patch: unknown): Dict {
  const merge = (base: unknown, over: unknown): unknown => {
    if (over === undefined || over === null) return base;
    if (Array.isArray(base)) return Array.isArray(over) ? over : base;
    if (typeof base === "object" && base !== null && typeof over === "object" && !Array.isArray(over)) {
      const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
      for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
        out[k] = k in out ? merge((base as Record<string, unknown>)[k], v) : v;
      }
      return out;
    }
    return over;
  };
  return merge(en, patch) as Dict;
}

const dictionaries: Record<Locale, Dict> = {
  en,
  ru: withFallback(ru),
  ar: withFallback(ar),
};

export function getDict(locale: Locale = defaultLocale): Dict {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/** Fill `{placeholder}` slots — e.g. t("Thanks, {name}!", { name: "Ann" }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}

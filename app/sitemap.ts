import type { MetadataRoute } from "next";
import { projectSlugs } from "@/lib/content";
import { languageAlternates, localePath, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/siteUrl";

const absolute = (path: string) => `${siteUrl}${path}`;

/** Every page is listed once per locale, cross-linked with hreflang alternates. */
function entry(path: string, priority: number, lastModified: Date) {
  const languages = Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, absolute(href)]),
  );
  return locales.map((locale) => ({
    url: absolute(localePath(locale, path)),
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...entry("/", 1, now),
    ...projectSlugs.flatMap((slug) => entry(`/projects/${slug}`, 0.8, now)),
  ];
}

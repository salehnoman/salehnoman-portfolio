import type { Metadata } from "next";
import { getContent, getProject } from "./content";
import { languageAlternates, localeMeta, localePath, locales, type Locale } from "./i18n";

const keywords: Record<Locale, string[]> = {
  en: ["Saleh Noman", "Data Scientist", "Data Engineer", "Machine Learning", "Web Scraping", "ETL", "Python", "AI-assisted development", "Moscow", "portfolio"],
  ru: ["Салех Номан", "Data Scientist", "дата-сайентист", "инженер данных", "машинное обучение", "веб-скрейпинг", "парсинг сайтов", "ETL", "Python", "Москва", "портфолио"],
  ar: ["صالح نعمان", "عالم بيانات", "مهندس بيانات", "تعلم آلي", "استخلاص بيانات الويب", "ETL", "Python", "موسكو", "معرض أعمال"],
};

/** Other locales, for the og:locale:alternate hints. */
function alternateOgLocales(locale: Locale) {
  return locales.filter((l) => l !== locale).map((l) => localeMeta[l].ogLocale);
}

export function homeMetadata(locale: Locale): Metadata {
  const { site } = getContent(locale);
  const title = `${site.name} — ${site.role}`;
  const url = localePath(locale, "/");

  return {
    title: { absolute: title },
    description: site.description,
    keywords: keywords[locale],
    alternates: { canonical: url, languages: languageAlternates("/") },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description: site.description,
      url,
      images: [{ url: "/og-image.png?v=4", width: 1200, height: 630, alt: title }],
      locale: localeMeta[locale].ogLocale,
      alternateLocale: alternateOgLocales(locale),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: site.description,
      images: ["/og-image.png?v=4"],
    },
  };
}

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = getProject(locale, slug);
  if (!project) return {};
  const { site } = getContent(locale);
  const path = `/projects/${project.slug}`;
  const ogImage = `/screenshots/${project.slug}/${project.thumb}`;
  const image = ogImage.endsWith(".svg") ? "/og-image.png" : ogImage;

  return {
    // Absolute so the "· <name>" suffix is the localized name, not the layout default.
    title: { absolute: `${project.title} · ${site.name}` },
    description: project.summary,
    alternates: { canonical: localePath(locale, path), languages: languageAlternates(path) },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      url: localePath(locale, path),
      type: "article",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: alternateOgLocales(locale),
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      images: [image],
    },
  };
}

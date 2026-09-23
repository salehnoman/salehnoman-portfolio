import type { Locale } from "./i18n";
import { defaultLocale } from "./i18n";

import siteEn from "@/content/site.json";
import aboutEn from "@/content/about.json";
import servicesEn from "@/content/services.json";
import skillsEn from "@/content/skills.json";
import experienceEn from "@/content/experience.json";
import educationEn from "@/content/education.json";
import projectsEn from "@/content/projects.json";
import moreProjectsEn from "@/content/more-projects.json";
import testimonialsEn from "@/content/testimonials.json";

import siteRu from "@/content/ru/site.json";
import aboutRu from "@/content/ru/about.json";
import servicesRu from "@/content/ru/services.json";
import skillsRu from "@/content/ru/skills.json";
import experienceRu from "@/content/ru/experience.json";
import educationRu from "@/content/ru/education.json";
import projectsRu from "@/content/ru/projects.json";
import moreProjectsRu from "@/content/ru/more-projects.json";
import testimonialsRu from "@/content/ru/testimonials.json";

import siteAr from "@/content/ar/site.json";
import aboutAr from "@/content/ar/about.json";
import servicesAr from "@/content/ar/services.json";
import skillsAr from "@/content/ar/skills.json";
import experienceAr from "@/content/ar/experience.json";
import educationAr from "@/content/ar/education.json";
import projectsAr from "@/content/ar/projects.json";
import moreProjectsAr from "@/content/ar/more-projects.json";
import testimonialsAr from "@/content/ar/testimonials.json";

import type { Project } from "@/data/projects";

type Json = Record<string, unknown>;

/**
 * Overlay a partial translation onto the English source.
 *
 * - objects merge key-by-key, so an overlay only has to carry the fields it
 *   translates (icons, colours, links and slugs stay on the English value);
 * - arrays merge index-by-index, with any English entry the overlay doesn't
 *   reach left untouched — so newly-added, untranslated content still renders.
 */
function overlay<T>(base: T, patch: unknown): T {
  if (patch === undefined || patch === null) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(patch)) return base;
    return base.map((item, i) => (i < patch.length ? overlay(item, patch[i]) : item)) as unknown as T;
  }
  if (typeof base === "object" && base !== null) {
    if (typeof patch !== "object" || Array.isArray(patch)) return base;
    const out: Json = { ...(base as Json) };
    for (const [key, value] of Object.entries(patch as Json)) {
      out[key] = key in out ? overlay((base as Json)[key], value) : value;
    }
    return out as T;
  }
  return patch as T;
}

/** Projects are keyed by slug so reordering or inserting a case study can't desync translations. */
function overlayProjects(base: Project[], patch: Record<string, unknown>): Project[] {
  return base.map((project) => overlay(project, patch[project.slug]));
}

const overlays = {
  en: null,
  ru: {
    site: siteRu,
    about: aboutRu,
    services: servicesRu,
    skills: skillsRu,
    experience: experienceRu,
    education: educationRu,
    projects: projectsRu as Record<string, unknown>,
    moreProjects: moreProjectsRu,
    testimonials: testimonialsRu,
  },
  ar: {
    site: siteAr,
    about: aboutAr,
    services: servicesAr,
    skills: skillsAr,
    experience: experienceAr,
    education: educationAr,
    projects: projectsAr as Record<string, unknown>,
    moreProjects: moreProjectsAr,
    testimonials: testimonialsAr,
  },
} as const;

const englishProjects = projectsEn.projects as unknown as Project[];

function build(locale: Locale) {
  const patch = overlays[locale];
  const site = overlay(siteEn, patch?.site);
  const about = overlay(aboutEn, patch?.about);
  const services = overlay(servicesEn, patch?.services);
  const skills = overlay(skillsEn, patch?.skills);
  const experience = overlay(experienceEn, patch?.experience).experience;
  const education = overlay(educationEn, patch?.education);
  const moreProjects = overlay(moreProjectsEn, patch?.moreProjects).moreProjects;
  const testimonials = overlay(testimonialsEn, patch?.testimonials);
  const projects = patch ? overlayProjects(englishProjects, patch.projects) : englishProjects;

  return {
    locale,
    site,
    about,
    services,
    skills,
    experience,
    education,
    moreProjects,
    testimonials,
    projects: [...projects].sort((a, b) => a.order - b.order),
    /** Only non-placeholder reviews are shown on the live site. */
    liveTestimonials: testimonials.items.filter(
      (t) => !("placeholder" in t && (t as { placeholder?: boolean }).placeholder),
    ),
  };
}

// Built once per locale at module load — the content is static JSON.
const cache = {
  en: build("en"),
  ru: build("ru"),
  ar: build("ar"),
} as const;

export type Content = ReturnType<typeof build>;

export function getContent(locale: Locale = defaultLocale): Content {
  return cache[locale] ?? cache[defaultLocale];
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return getContent(locale).projects.find((p) => p.slug === slug);
}

/** Slugs are locale-independent — the same URL segment is used in every language. */
export const projectSlugs = englishProjects
  .slice()
  .sort((a, b) => a.order - b.order)
  .map((p) => p.slug);

/** Résumé download for a locale — a Russian CV exists; Arabic falls back to English. */
export function resumeFor(locale: Locale): string {
  const { site } = getContent(locale);
  return locale === "ru" ? site.resume.ru : site.resume.en;
}

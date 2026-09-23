import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPage from "@/components/pages/ProjectPage";
import { projectSlugs } from "@/lib/content";
import { projectMetadata } from "@/lib/metadata";
import { isLocale, prefixedLocales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return prefixedLocales.flatMap((locale) => projectSlugs.map((slug) => ({ locale, slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  return isLocale(locale) ? projectMetadata(locale, slug) : {};
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || locale === "en") notFound();
  return <ProjectPage locale={locale as Locale} slug={slug} />;
}

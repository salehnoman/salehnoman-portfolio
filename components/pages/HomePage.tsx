import { getContent, resumeFor } from "@/lib/content";
import { getDict } from "@/lib/dictionary";
import { dirOf, localeMeta, type Locale } from "@/lib/i18n";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage({ locale }: { locale: Locale }) {
  const { site, skills } = getContent(locale);
  const t = getDict(locale);

  return (
    <div lang={localeMeta[locale].htmlLang} dir={dirOf(locale)}>
      <a href="#main" className="skip-link">{t.skipToContent}</a>
      <Header locale={locale} t={t} siteName={site.name} resumeHref={resumeFor(locale)} onHome />
      <main id="main">
        <Hero locale={locale} />
        <About locale={locale} />
        <Services locale={locale} />
        <Skills
          t={t.skills}
          topStrengths={skills.topStrengths}
          skillGroups={skills.skillGroups}
          languages={skills.languages}
        />
        <Experience locale={locale} />
        <Projects locale={locale} />
        <Testimonials locale={locale} />
        <Education locale={locale} />
        <Contact site={site} t={t} />
      </main>
      <Footer locale={locale} path="/" />
    </div>
  );
}

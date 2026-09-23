import { notFound } from "next/navigation";
import { getContent, getProject, resumeFor } from "@/lib/content";
import { getDict } from "@/lib/dictionary";
import { dirOf, localeMeta, localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/siteUrl";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Icon from "@/components/Icon";

export default function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const project = getProject(locale, slug);
  if (!project) notFound();

  const { site, projects } = getContent(locale);
  const t = getDict(locale);

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  const sections = [
    { label: t.project.problem, body: project.problem, icon: "target" },
    { label: t.project.approach, body: project.approach, icon: "code" },
    { label: t.project.results, body: project.results, icon: "chart" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    abstract: project.oneLiner,
    description: project.summary,
    inLanguage: localeMeta[locale].htmlLang,
    keywords: project.tech.join(", "),
    author: { "@type": "Person", name: site.name, url: siteUrl },
    ...(project.links.github ? { codeRepository: project.links.github } : {}),
  };

  return (
    <div lang={localeMeta[locale].htmlLang} dir={dirOf(locale)}>
      <a href="#main" className="skip-link">{t.skipToContent}</a>
      <Header locale={locale} t={t} siteName={site.name} resumeHref={resumeFor(locale)} />
      <main id="main">
        <div style={{ background: "linear-gradient(180deg, var(--header-tint) 0%, var(--page) 100%)" }}>
          <div className="mx-auto w-full max-w-[900px] px-5 pb-8 pt-8 sm:px-6 lg:px-8">
            <a href={`${localePath(locale, "/")}#projects`} className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent-strong)]">
              <Icon name="arrow-left" size={16} className="rtl:-scale-x-100" /> {t.project.allProjects}
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[var(--accent)]/12 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--accent-strong)] ring-1 ring-inset ring-[var(--accent)]/25">
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                  <Icon name="sparkles" size={13} /> {t.project.featured}
                </span>
              )}
              {project.year && <span className="text-xs text-[var(--muted)]">{project.year}</span>}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[var(--navy)] sm:text-4xl lg:text-[2.75rem]">
              {project.title}
            </h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[var(--ink)]">{project.oneLiner}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-strong)]">
                  <Icon name="external" size={16} /> {t.project.liveDemo}
                </a>
              )}
              {project.links.github ? (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--pill-bg)] px-4 py-2 text-sm font-semibold text-[var(--navy)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]">
                  <Icon name="github" size={16} /> {t.project.viewSource}
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline)] bg-[var(--pill-bg)] px-4 py-2 text-sm font-medium text-[var(--muted)]">
                  <Icon name="github" size={16} /> {t.project.privateRepo}
                </span>
              )}
            </div>
          </div>
        </div>

        <article className="mx-auto w-full max-w-[900px] px-5 py-10 sm:px-6 lg:px-8">
          {project.metrics.length > 0 && (
            <dl className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4" data-reveal>
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-center">
                  <dt className="text-xl font-extrabold tracking-tight text-[var(--navy)] sm:text-2xl">{m.value}</dt>
                  <dd className="mt-1 text-[11px] leading-tight text-[var(--muted)]">{m.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mb-10" data-reveal>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-[var(--navy)]">{t.project.techStack}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li key={tech} className="inline-flex items-center rounded-full border border-[var(--hairline)] bg-[var(--pill-bg)] px-2.5 py-1 text-xs font-medium text-[var(--accent-strong)]">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            {sections.map((s) => (
              <section key={s.label} data-reveal>
                <h2 className="mb-2 flex items-center gap-2 text-lg font-bold text-[var(--navy)]">
                  <span className="grid size-8 place-items-center rounded-lg bg-[var(--header-tint)] text-[var(--accent)]">
                    <Icon name={s.icon} size={17} />
                  </span>
                  {s.label}
                </h2>
                <p className="text-base leading-relaxed text-[var(--ink)]">{s.body}</p>
              </section>
            ))}
          </div>

          {project.highlights.length > 0 && (
            <section className="mt-10" data-reveal>
              <h2 className="mb-4 text-lg font-bold text-[var(--navy)]">{t.project.notableEngineering}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-sm leading-relaxed text-[var(--ink)]">
                    <Icon name="check" size={17} className="mt-0.5 shrink-0 text-[var(--accent)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.gallery.length > 0 && (
            <section className="mt-12" data-reveal>
              <h2 className="mb-2 text-lg font-bold text-[var(--navy)]">{t.project.screenshots}</h2>
              <p className="mb-5 text-sm text-[var(--muted)]">
                {project.repoVisibility === "private" ? t.project.privateNote : t.project.publicNote}
              </p>
              <Gallery
                slug={project.slug}
                items={project.gallery}
                labels={{ enlarge: t.project.enlarge, closePreview: t.project.closePreview, imagePreview: t.project.imagePreview }}
              />
            </section>
          )}

          {project.deepDive.length > 0 && (
            <section className="prose-body mt-12" data-reveal>
              <h2>{t.project.deepDive}</h2>
              {project.deepDive.map((p, i) => (
                <p key={i} dangerouslySetInnerHTML={{ __html: p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>") }} />
              ))}
            </section>
          )}

          <nav className="mt-14 flex flex-col gap-3 border-t border-[var(--hairline)] pt-8 sm:flex-row sm:justify-between" aria-label={t.project.moreProjects}>
            {prev ? (
              <a href={localePath(locale, `/projects/${prev.slug}`)} className="group flex flex-1 items-center gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]">
                <Icon name="arrow-left" size={18} className="shrink-0 text-[var(--accent)] transition-transform group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1" />
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">{t.project.previous}</span>
                  <span className="block truncate text-sm font-bold text-[var(--navy)]">{prev.title}</span>
                </span>
              </a>
            ) : (
              <span className="hidden flex-1 sm:block" />
            )}
            {next && (
              <a href={localePath(locale, `/projects/${next.slug}`)} className="group flex flex-1 items-center justify-end gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--card)] p-4 text-end transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]">
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">{t.project.next}</span>
                  <span className="block truncate text-sm font-bold text-[var(--navy)]">{next.title}</span>
                </span>
                <Icon name="arrow-right" size={18} className="shrink-0 text-[var(--accent)] transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </a>
            )}
          </nav>
        </article>
      </main>
      <Footer locale={locale} path={`/projects/${project.slug}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}

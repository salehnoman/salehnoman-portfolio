import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/siteUrl";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2e73b8",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before the page paints: restores the saved theme and mirrors the URL's
 * locale onto <html lang/dir>. Each page also sets lang/dir on its own wrapper,
 * so direction is correct even with JavaScript disabled.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.setAttribute('data-theme',t);}catch(e){}try{var s=location.pathname.split('/')[1];var l=(s==='ru'||s==='ar')?s:'en';d.lang=l;d.dir=(l==='ar')?'rtl':'ltr';}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: ["Салех Номан", "صالح نعمان"],
  jobTitle: "Data Scientist · Data & Automation Engineer",
  description: site.description,
  email: `mailto:${site.email}`,
  url: siteUrl,
  image: `${siteUrl}/og-image.png`,
  address: { "@type": "PostalAddress", addressLocality: "Moscow", addressCountry: "RU" },
  alumniOf: [{ "@type": "CollegeOrUniversity", name: 'National University of Science and Technology "MISIS"' }],
  knowsLanguage: ["Arabic", "English", "Russian", "Japanese"],
  knowsAbout: ["Data Science", "Machine Learning", "Web Scraping", "ETL", "Data Engineering", "Python", "AI-Assisted Development"],
  sameAs: [site.links.linkedin, site.links.github],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {children}
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}

import siteData from "@/content/site.json";

/**
 * Global site metadata + contact info.
 * Edit via the /admin panel, or directly in content/site.json.
 *
 * Translations live in content/<locale>/site.json — use `getContent(locale).site`
 * in components so the localized values are picked up.
 */
export const site = siteData;

/**
 * Anchor navigation (structural — not part of editable content).
 * `key` resolves the visible label from content/i18n/<locale>.json → nav.
 */
export const navLinks = [
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#skills", key: "skills" },
  { href: "#experience", key: "experience" },
  { href: "#projects", key: "projects" },
  { href: "#reviews", key: "reviews" },
  { href: "#contact", key: "contact" },
] as const satisfies readonly { href: string; key: keyof typeof import("@/content/i18n/en.json")["nav"] }[];

/**
 * Project case-study shape. The live source is content/projects.json (editable
 * via the /admin panel), with translations in content/<locale>/projects.json
 * keyed by slug. Read projects through `getContent(locale)` in lib/content.ts.
 *
 * Gallery `file` values live under public/screenshots/<slug>/.
 */
export type GalleryItem = { file: string; alt: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  order: number;
  featured: boolean;
  category: string;
  year?: string;
  oneLiner: string;
  summary: string;
  tech: string[];
  problem: string;
  approach: string;
  results: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
  links: { github?: string; demo?: string };
  repoVisibility: "public" | "private";
  thumb: string;
  gallery: GalleryItem[];
  deepDive: string[];
};

import worksData from "./data/works.json";
import type { CaseBlock, Work } from "../types";

const rawWorks: unknown[] = Array.isArray(worksData) ? worksData : [];

const normalized: Work[] = [];
const seenSlugs = new Set<string>();

for (const entry of rawWorks) {
  if (!entry || typeof entry !== "object") continue;
  const item = entry as Partial<Work> & Record<string, unknown>;
  const slug = typeof item.slug === "string" ? item.slug.trim() : "";
  if (!slug || seenSlugs.has(slug)) continue;
  seenSlugs.add(slug);

  const title =
    typeof item.title === "string" && item.title.trim()
      ? item.title.trim()
      : "Untitled project";

  normalized.push({
    ...(item as unknown as Work),
    slug,
    title,
    category: (typeof item.category === "string" && item.category.trim()
      ? item.category
      : "SYSTEM DESIGN") as Work["category"],
    date: typeof item.date === "string" ? item.date : "",
    year: typeof item.year === "string" ? item.year : "",
    client: typeof item.client === "string" ? item.client : "",
    duration: typeof item.duration === "string" ? item.duration : "",
    summary: typeof item.summary === "string" ? item.summary : "",
    cover: typeof item.cover === "string" ? item.cover.trim() : "",
    coverAlt:
      typeof item.coverAlt === "string" && item.coverAlt.trim()
        ? item.coverAlt
        : title,
    gallery: Array.isArray(item.gallery)
      ? item.gallery.map((value) => String(value)).filter(Boolean)
      : [],
    body: Array.isArray(item.body) ? (item.body as CaseBlock[]) : [],
    tags: Array.isArray(item.tags)
      ? item.tags.map((value) => String(value)).filter(Boolean)
      : [],
    featured: Boolean(item.featured),
  });
}

export const works: Work[] = normalized;

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getNextWorks(slug: string, count = 2): Work[] {
  if (!works.length) return [];
  const index = works.findIndex((work) => work.slug === slug);
  if (index === -1) return works.slice(0, count);

  const next: Work[] = [];
  for (let step = 1; step < works.length && next.length < count; step += 1) {
    next.push(works[(index + step) % works.length]);
  }
  return next;
}

export const workIndex = {
  number: "02",
  label: "Portfolio 2026",
  tagline: "All Case Studies",
  titleLines: ["Selected", "work."],
  description:
    "Selected builds across mobile, web, and systems design - each one shaped from a real operational constraint and carried through to a working release.",
  moreWorksLabel: "More Works",
  moreWorksItems: ["More Works", "Case Studies", "Selected 2026", "Built to Ship"],
  livePreviewLabel: "Live Preview",
  datePrefix: "Published",
  metaLabels: {
    year: "Year",
    client: "Client",
    category: "Category",
    duration: "Product Duration",
  },
  tagsLabel: "Stack & Focus",
  galleryLabel: "Project Gallery",
  coverPlaceholder: "Cover coming soon",
  coverCaption: "Selected work / 2026",
  metaAriaLabel: "Project details",
  notFoundTitle: "Work Not Found",
} as const;

export const workCategories = Array.from(
  new Set(works.map((work) => work.category)),
);

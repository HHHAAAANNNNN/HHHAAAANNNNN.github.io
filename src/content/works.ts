import worksData from "./data/works.json";
import type { Work } from "../types";

export const works: Work[] = worksData as Work[];

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getNextWorks(slug: string, count = 2): Work[] {
  const index = works.findIndex((work) => work.slug === slug);
  if (index === -1) return works.slice(0, count);
  return Array.from({ length: count }, (_, offset) => {
    return works[(index + offset + 1) % works.length];
  });
}

export const workIndex = {
  number: "02",
  label: "Portfolio 2026",
  tagline: "All Case Studies",
  titleLines: ["Selected", "work."],
  description:
    "Six selected builds across mobile, web, and systems design — each one shaped from a real operational constraint and carried through to a working release.",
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
  coverCaption: "Selected work / 2026",
  metaAriaLabel: "Project details",
  notFoundTitle: "Work Not Found",
} as const;

export const workCategories = Array.from(
  new Set(works.map((work) => work.category)),
);

import worksData from "./data/works.json";
import type {
  BeforeAfter,
  CaseBlock,
  CaptionedImage,
  CaseStudyNarrative,
  CoverVideo,
  ProjectMetric,
  ProjectTimelineEntry,
  Work,
  WorkLink,
} from "../types";
import { featureEnabled } from "./features";
import {
  boolean,
  isRecord,
  number,
  records,
  richText,
  text,
  textList,
} from "./normalize";

function normalizeBlocks(value: unknown): CaseBlock[] {
  const blocks: CaseBlock[] = [];

  for (const entry of records(value)) {
    const type = text(entry.type);

    if (type === "prose") {
      const heading = text(entry.heading);
      const body = text(entry.text);
      if (!heading && !body) continue;
      blocks.push({ type: "prose", heading, text: body });
      continue;
    }

    if (type === "image") {
      const src = text(entry.src);
      if (!src) continue;
      const caption = text(entry.caption);
      blocks.push({
        type: "image",
        src,
        alt: text(entry.alt, "Case study image"),
        ...(caption ? { caption } : {}),
      });
      continue;
    }

    if (type === "demo") {
      blocks.push({ type: "demo" });
    }
  }

  return blocks;
}

function normalizeImages(value: unknown): CaptionedImage[] {
  return records(value)
    .map((entry) => ({
      src: text(entry.src),
      alt: text(entry.alt, text(entry.caption, "Project image")),
      caption: text(entry.caption),
    }))
    .filter((image) => image.src);
}

function normalizeCoverVideo(value: unknown): CoverVideo | undefined {
  if (!isRecord(value)) return undefined;
  const src = text(value.src);
  if (!src) return undefined;

  return {
    src,
    frame: Math.max(0, number(value.frame, 0)),
    title: text(value.title),
    label: text(value.label),
  };
}

function normalizeMetrics(value: unknown): ProjectMetric[] {
  const metrics: ProjectMetric[] = [];
  for (const entry of records(value)) {
    const label = text(entry.label);
    const metricValue = text(entry.value);
    if (!label && !metricValue) continue;
    const unit = text(entry.unit);
    const description = text(entry.description);
    metrics.push({
      label,
      value: metricValue,
      ...(unit ? { unit } : {}),
      ...(description ? { description } : {}),
    });
  }
  return metrics;
}

function normalizeTimeline(value: unknown): ProjectTimelineEntry[] {
  const entries: ProjectTimelineEntry[] = [];
  for (const entry of records(value)) {
    const title = text(entry.title);
    const description = richText(entry.description);
    const date = text(entry.date);
    const image = text(entry.image);
    if (!title && !description && !date) continue;
    entries.push({
      date,
      title,
      description,
      ...(image ? { image } : {}),
    });
  }
  return entries;
}

function normalizeBeforeAfter(
  item: Record<string, unknown>,
): BeforeAfter | undefined {
  const beforeImage = text(item.beforeImage);
  const afterImage = text(item.afterImage);
  if (!beforeImage || !afterImage) return undefined;

  return {
    beforeImage,
    afterImage,
    beforeLabel: text(item.beforeLabel, "Before"),
    afterLabel: text(item.afterLabel, "After"),
    beforeAlt: text(item.beforeAlt, "Before state"),
    afterAlt: text(item.afterAlt, "After state"),
  };
}

function normalizeCaseStudy(
  item: Record<string, unknown>,
): CaseStudyNarrative | undefined {
  const challenge = richText(item.challenge);
  const solution = richText(item.solution);
  const impact = richText(item.impact);
  const lessonsLearned = richText(item.lessonsLearned);
  const responsibilities = textList(item.responsibilities);
  const technologies = textList(item.technologies);

  if (
    !challenge &&
    !solution &&
    !impact &&
    !lessonsLearned &&
    responsibilities.length === 0 &&
    technologies.length === 0
  ) {
    return undefined;
  }

  return {
    challenge,
    solution,
    impact,
    responsibilities,
    technologies,
    lessonsLearned,
  };
}

function normalizeLinks(value: unknown): WorkLink[] {
  const links: WorkLink[] = [];
  for (const entry of records(value)) {
    const url = text(entry.url);
    if (!url) continue;
    links.push({ label: text(entry.label, "Open link"), url });
  }
  return links;
}

const normalized: Work[] = [];
const seenSlugs = new Set<string>();

for (const item of records(worksData)) {
  const slug = text(item.slug);
  if (!slug || seenSlugs.has(slug)) continue;

  const title = text(item.title);
  const summary = richText(item.summary);
  const cover = text(item.cover);
  const body = normalizeBlocks(item.body);
  const coverVideo = normalizeCoverVideo(item.coverVideo);
  const links = normalizeLinks(item.links);
  const tags = textList(item.tags);
  const gallery = textList(item.gallery);
  const metrics = featureEnabled("works", "metrics")
    ? normalizeMetrics(item.metrics)
    : [];
  const timeline = featureEnabled("works", "timeline")
    ? normalizeTimeline(item.timeline)
    : [];
  const beforeAfter = featureEnabled("works", "beforeAfter")
    ? normalizeBeforeAfter(item)
    : undefined;
  const caseStudy = featureEnabled("works", "caseStudy")
    ? normalizeCaseStudy(item)
    : undefined;
  const repoUrl = featureEnabled("works", "github") ? text(item.repoUrl) : "";
  const githubStats = Boolean(repoUrl) && boolean(item.githubStats);

  // Skip blank rows created in the admin panel; they would otherwise show up
  // as an "Untitled project" card with no cover, meta, or body.
  if (
    !title &&
    !summary &&
    !cover &&
    !coverVideo &&
    body.length === 0 &&
    links.length === 0 &&
    tags.length === 0
  ) {
    continue;
  }

  seenSlugs.add(slug);

  const livePreview = text(item.livePreview);
  const livePreviewLabel = text(item.livePreviewLabel);

  normalized.push({
    slug,
    title: title || "Untitled project",
    category: (text(item.category) || "SYSTEM DESIGN") as Work["category"],
    date: text(item.date),
    year: text(item.year),
    client: text(item.client),
    duration: text(item.duration),
    summary,
    ...(livePreview ? { livePreview } : {}),
    ...(livePreviewLabel ? { livePreviewLabel } : {}),
    ...(links.length ? { links } : {}),
    ...(coverVideo ? { coverVideo } : {}),
    cover,
    coverAlt: text(item.coverAlt, title || "Project cover"),
    ...(text(item.cardCover) ? { cardCover: text(item.cardCover) } : {}),
    ...(text(item.cardTitle) ? { cardTitle: text(item.cardTitle) } : {}),
    ...(text(item.cardLabel) ? { cardLabel: text(item.cardLabel) } : {}),
    gallery,
    headerImages: normalizeImages(item.headerImages),
    howItWorks: textList(item.howItWorks),
    documentation: normalizeImages(item.documentation),
    demoEnabled: boolean(item.demoEnabled),
    body,
    tags,
    featured: boolean(item.featured),
    metrics,
    timeline,
    ...(beforeAfter ? { beforeAfter } : {}),
    ...(caseStudy ? { caseStudy } : {}),
    ...(repoUrl ? { repoUrl } : {}),
    githubStats,
  });
}

export const works: Work[] = normalized;

export function getWorkBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

/**
 * Related works first (same category or shared tags, current project excluded),
 * then the remaining projects in their authored order.
 */
export function getNextWorks(slug: string, count = 2): Work[] {
  if (!works.length) return [];
  const current = works.find((work) => work.slug === slug);
  if (!current) return works.slice(0, count);

  // `features["works.related"] = false` restores the plain list order.
  if (!featureEnabled("works", "related")) {
    const index = works.indexOf(current);
    const sequential: Work[] = [];
    for (
      let step = 1;
      step < works.length && sequential.length < count;
      step += 1
    ) {
      sequential.push(works[(index + step) % works.length]);
    }
    return sequential;
  }

  const inOrder = works.filter((work) => work.slug !== slug);
  const ranked = inOrder
    .map((work, position) => ({
      work,
      position,
      score:
        (work.category === current.category ? 2 : 0) +
        work.tags.filter((tag) => current.tags.includes(tag)).length,
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.position - b.position)
    .map((entry) => entry.work);

  const picks = ranked.slice(0, count);
  for (const work of inOrder) {
    if (picks.length >= count) break;
    if (!picks.some((pick) => pick.slug === work.slug)) picks.push(work);
  }
  return picks;
}

export const workIndex = {
  number: "02",
  label: "Portfolio 2026",
  tagline: "All Case Studies",
  titleLines: ["Selected", "work."],
  description:
    "Selected builds across mobile, web, and systems design — each one shaped from a real operational constraint and carried through to a working release.",
  moreWorksLabel: "More Works",
  moreWorksItems: [
    "More Works",
    "Case Studies",
    "Selected 2026",
    "Built to Ship",
  ],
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
  emptyLabel: "Case studies are being prepared. Check back soon.",
} as const;

export const workCategories = Array.from(
  new Set(works.map((work) => work.category)),
);

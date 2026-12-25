import aboutData from "./data/about.json";
import type { About } from "../types";

type RawFact = { label?: unknown; value?: unknown };

const rawFacts: unknown[] = Array.isArray(aboutData.facts)
  ? aboutData.facts
  : [];
const rawParagraphs: unknown[] = Array.isArray(aboutData.paragraphs)
  ? aboutData.paragraphs
  : [];
const rawTitle: unknown[] = Array.isArray(aboutData.title)
  ? aboutData.title
  : [];

export const about: About = {
  kicker: typeof aboutData.kicker === "string" ? aboutData.kicker : "",
  title: rawTitle.map((line) => String(line)),
  statement:
    typeof aboutData.statement === "string" ? aboutData.statement : "",
  paragraphs: rawParagraphs.map((paragraph) => String(paragraph)),
  facts: rawFacts
    .filter((fact): fact is RawFact => Boolean(fact && typeof fact === "object"))
    .map((fact) => ({
      label: typeof fact.label === "string" ? fact.label : "",
      value: typeof fact.value === "string" ? fact.value : "",
    })),
  image: typeof aboutData.image === "string" ? aboutData.image.trim() : "",
  imageAlt: typeof aboutData.imageAlt === "string" ? aboutData.imageAlt : "",
};

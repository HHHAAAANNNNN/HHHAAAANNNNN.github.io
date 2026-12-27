import aboutData from "./data/about.json";
import type { About } from "../types";
import { asRecord, records, text, textList } from "./normalize";

const raw = asRecord(aboutData);

export const about: About = {
  kicker: text(raw.kicker),
  title: textList(raw.title),
  statement: text(raw.statement),
  paragraphs: textList(raw.paragraphs),
  facts: records(raw.facts)
    .map((fact) => ({
      label: text(fact.label),
      value: text(fact.value),
    }))
    .filter((fact) => fact.label !== "" || fact.value !== ""),
  image: text(raw.image),
  imageAlt: text(raw.imageAlt),
  imageCaption: text(raw.imageCaption),
};

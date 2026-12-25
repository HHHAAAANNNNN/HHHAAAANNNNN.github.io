import experienceData from "./data/experience.json";
import type { ExperienceEntry } from "../types";
import { boolean, records, text } from "./normalize";

export const experience: ExperienceEntry[] = records(experienceData)
  .map((entry, index): ExperienceEntry => ({
    id: text(entry.id, `experience-${index + 1}`),
    role: text(entry.role),
    company: text(entry.company),
    period: text(entry.period),
    start: text(entry.start),
    end: text(entry.end),
    description: text(entry.description),
    current: boolean(entry.current),
  }))
  .filter(
    (entry) =>
      entry.role !== "" ||
      entry.company !== "" ||
      entry.description !== "",
  );

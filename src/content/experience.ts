import experienceData from "./data/experience.json";
import type { ExperienceEntry } from "../types";

const rawExperience = Array.isArray(experienceData) ? experienceData : [];

export const experience: ExperienceEntry[] = rawExperience
  .filter((item) => item && typeof item === "object")
  .map((item, index) => {
    const entry = item as Partial<ExperienceEntry>;
    return {
      id:
        typeof entry.id === "string" && entry.id.trim()
          ? entry.id
          : `experience-${index + 1}`,
      role: typeof entry.role === "string" ? entry.role : "",
      company: typeof entry.company === "string" ? entry.company : "",
      period: typeof entry.period === "string" ? entry.period : "",
      start: typeof entry.start === "string" ? entry.start : "",
      end: typeof entry.end === "string" ? entry.end : "",
      description:
        typeof entry.description === "string" ? entry.description : "",
      current: Boolean(entry.current),
    };
  });

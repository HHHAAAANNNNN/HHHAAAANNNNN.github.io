import toolsData from "./data/tools.json";
import type { Tool } from "../types";

type RawTool = {
  id?: unknown;
  name?: unknown;
  category?: unknown;
  description?: unknown;
  proficiency?: unknown;
};

const rawTools: unknown[] = Array.isArray(toolsData) ? toolsData : [];

export const tools: Tool[] = rawTools
  .filter((item): item is RawTool => Boolean(item && typeof item === "object"))
  .map((item, index) => {
    const numeric =
      typeof item.proficiency === "number"
        ? item.proficiency
        : Number(item.proficiency);
    const proficiency = Number.isFinite(numeric)
      ? Math.min(100, Math.max(0, numeric))
      : 0;

    return {
      id:
        typeof item.id === "string" && item.id.trim()
          ? item.id
          : `tool-${index + 1}`,
      name: typeof item.name === "string" ? item.name : "",
      category: typeof item.category === "string" ? item.category : "",
      proficiency,
      description:
        typeof item.description === "string" ? item.description : "",
    };
  });

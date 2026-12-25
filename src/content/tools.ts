import toolsData from "./data/tools.json";
import type { Tool } from "../types";
import { clampedNumber, records, text } from "./normalize";

export const tools: Tool[] = records(toolsData)
  .map((item, index): Tool => ({
    id: text(item.id, `tool-${index + 1}`),
    name: text(item.name),
    category: text(item.category),
    proficiency: clampedNumber(item.proficiency, 0, 100, 0),
    description: text(item.description),
  }))
  .filter(
    (tool) =>
      tool.name !== "" || tool.description !== "" || tool.category !== "",
  );

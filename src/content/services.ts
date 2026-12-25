import servicesData from "./data/services.json";
import type { Service } from "../types";
import { records, text } from "./normalize";

export const services: Service[] = records(servicesData)
  .map((item, index): Service => ({
    id: text(item.id, `service-${index + 1}`),
    index: String(index + 1).padStart(2, "0"),
    title: text(item.title),
    description: text(item.description),
  }))
  .filter((item) => item.title !== "" || item.description !== "");

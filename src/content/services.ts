import servicesData from "./data/services.json";
import type { Service } from "../types";

type RawService = {
  id?: unknown;
  title?: unknown;
  description?: unknown;
};

const rawServices: unknown[] = Array.isArray(servicesData) ? servicesData : [];

export const services: Service[] = rawServices
  .filter((item): item is RawService => Boolean(item && typeof item === "object"))
  .map((item, index) => ({
    id:
      typeof item.id === "string" && item.id.trim()
        ? item.id
        : `service-${index + 1}`,
    index: String(index + 1).padStart(2, "0"),
    title: typeof item.title === "string" ? item.title : "",
    description: typeof item.description === "string" ? item.description : "",
  }));

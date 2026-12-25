import clientsData from "./data/clients.json";
import type { Client } from "../types";

const rawClients: unknown[] = Array.isArray(clientsData) ? clientsData : [];

export const clients: Client[] = rawClients
  .filter((item): item is Partial<Client> => Boolean(item && typeof item === "object"))
  .map((item) => ({
    name: typeof item.name === "string" ? item.name.trim() : "",
    sector: typeof item.sector === "string" ? item.sector.trim() : "",
  }))
  .filter((client) => client.name !== "");

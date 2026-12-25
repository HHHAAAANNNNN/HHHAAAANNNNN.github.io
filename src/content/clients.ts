import clientsData from "./data/clients.json";
import type { Client } from "../types";
import { records, text } from "./normalize";

export const clients: Client[] = records(clientsData)
  .map((item): Client => ({
    name: text(item.name),
    sector: text(item.sector),
  }))
  .filter((client) => client.name !== "");

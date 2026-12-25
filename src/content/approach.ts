import approachData from "./data/approach.json";
import type { ApproachPhase } from "../types";
import { asRecord, records, text, textList } from "./normalize";

const raw = asRecord(approachData);

export const approach = {
  label: text(raw.label),
  title: textList(raw.title),
  intro: text(raw.intro),
  phases: records(raw.phases)
    .map((phase, index): ApproachPhase => ({
      id: text(phase.id, `phase-${index + 1}`),
      number: text(phase.number, String(index + 1).padStart(2, "0")),
      title: text(phase.title),
      description: text(phase.description),
      deliverables: textList(phase.deliverables),
    }))
    .filter((phase) => phase.title !== "" || phase.description !== ""),
};

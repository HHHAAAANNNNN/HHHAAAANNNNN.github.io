import approachData from "./data/approach.json";
import type { ApproachPhase } from "../types";

export const approach = {
  label: approachData.label,
  title: approachData.title,
  intro: approachData.intro,
  phases: approachData.phases as ApproachPhase[],
};

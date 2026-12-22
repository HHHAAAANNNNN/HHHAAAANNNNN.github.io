import type { ApproachPhase, Client } from "../types";

export const approach = {
  label: "Approach",
  title: ["Three", "phases."],
  intro:
    "I like software to feel inevitable: simple on the surface, carefully reasoned underneath. Every project starts with the same three-phase rhythm, whether it is a mobile app for low-vision students or an observability dashboard for a cloud platform.",
  phases: [
    {
      id: "scope",
      number: "01",
      title: "Scoping the Problem",
      description:
        "Before writing a line of code, I map who is blocked, what the current workaround costs, and which constraint is actually non-negotiable. The output is a narrow problem statement and a short list of success signals we can verify.",
      deliverables: ["Problem framing", "Success signals", "Technical constraints"],
    },
    {
      id: "build",
      number: "02",
      title: "Building the Solution",
      description:
        "I build the thinnest end-to-end slice first, then layer depth around it. Interfaces stay clear, data flows stay visible, and every dependency has to earn its place in the architecture.",
      deliverables: ["End-to-end slice", "Clear data model", "Working interface"],
    },
    {
      id: "ship",
      number: "03",
      title: "Refining & Shipping",
      description:
        "Shipping is part of design. I tune the edges, test failure paths, instrument the release, and leave documentation that makes the next change easier than the last one.",
      deliverables: ["Failure-path checks", "Monitoring & docs", "Calm deployment"],
    },
  ] satisfies ApproachPhase[],
};

export const clients: Client[] = [
  { name: "TELKOM", sector: "Education" },
  { name: "PELINDO", sector: "Logistics" },
  { name: "KOMINFO", sector: "Government" },
  { name: "XLSMART", sector: "Telecom" },
  { name: "LG SINARMAS", sector: "Cloud & Enterprise" },
];

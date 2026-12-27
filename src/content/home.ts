import { site } from "./site";

export const hero = {
  microLeft: "Portfolio / 2026",
  microCenter: "Software Engineer + DevOps",
  microRight: "Jakarta, ID",
  metaLabels: {
    location: "Based in",
    availability: "Availability",
    role: "Role",
  },
  workCta: "Selected Work",
  contactCta: "Contact Now",
  scrollLeft: "Scroll to explore",
  scrollRight: "Est. 2004 — Present",
} as const;

export const approachCopy = {
  tagline: "Three Phases",
  titleLines: ["Three", "phases."],
  phaseWord: "Phase",
  carouselAriaLabel: "Choose an approach phase",
  showPhaseLabel: "Show phase",
  previous: "Previous",
  previousAria: "Previous phase",
  next: "Next",
  nextAria: "Next phase",
  footerNote: "Three phases, one reliable release",
} as const;

export const clientsCopy = {
  ariaLabel: "Clients and collaborators",
} as const;

export const portfolioCopy = {
  number: "02",
  label: "Portfolio 2026",
  tagline: "Latest Portfolio",
  titleLines: ["Latest", "portfolio."],
  description:
    "Selected builds across mobile, web, and systems design — each one shaped from a real operational constraint and carried through to a working release.",
} as const;

export const aboutCopy = {
  number: "03",
  label: "Who Am I",
  tagline: "Since 2004",
  kicker: "More About /",
  titleLine: "MY SELF©",
  figureCaptionLeft: "Farhan Nugraha / Portrait",
  figureCaptionRight: "Est. 2004",
  resumeLabel: "Download Resume",
  resumePreviewLabel: "Preview Resume",
  resumeDownloadLabel: "Download PDF",
  resumeOpenLabel: "Open PDF",
  resumeCloseLabel: "Close preview",
  resumeModalTitle: "Resume / CV",
  resumeSheetWord: "Sheet",
  resumePrevLabel: "Previous sheet",
  resumeNextLabel: "Next sheet",
  resumeHint: "Use ← → keys or click Next / Prev to flip sheets",
  resumeScrollCloseHint:
    "Scroll up or down to close preview · Drag, click edge, or ← → to flip sheets",
  resumePickerLabel: "Choose CV",
  resumeRequestLabel: "Request Resume",
  resumeLoadingLabel: "Preparing preview...",
  resumeErrorLabel:
    "Preview could not be generated. Open or download the PDF instead.",
  portraitPlaceholder: "Portrait coming soon",
} as const;

export const servicesCopy = {
  number: "04",
  label: "Services",
  tagline: "Fast Delivery",
  titleLines: ["Core", "Capabilities."],
  description:
    "I help turn a rough requirement into a clear, dependable product — from the first interface sketch to the pipeline that carries it to production.",
} as const;

export const quoteCopy = {
  rightLabel: "Atomic Habits",
  supportingParagraphs: [
    "Goals give a direction. Systems make progress repeatable — clear interfaces, tested flows, visible metrics, and documentation that lets the next person keep going.",
    "That belief shapes how I work: small feedback loops, clean handoffs, and tools that stay understandable after launch.",
  ],
  portraitCaption: "Portrait / 2026",
  impactCaption: "ASEAN Impact 2025",
} as const;

export const experienceCopy = {
  number: "06",
  label: "Experience",
  tagline: "2023 — Present",
  titleLines: ["Experience", "so far."],
  description:
    "From teaching labs and shipping government tools to keeping enterprise cloud services observable — a short record of the rooms I have worked in.",
  currentLabel: "Now",
} as const;

export const imageMarqueeCopy = {
  ariaLabel: "Editorial gallery",
  caption: "Editorial",
} as const;

export const toolsCopy = {
  number: "07",
  label: "Tools",
  tagline: "Tools I Use",
  titleLines: ["Stack &", "Tools."],
  description:
    "The working set behind the projects: design tools, front-end frameworks, backend runtimes, and the observability stack that keeps them honest in production.",
  progressAriaSuffix: "proficiency",
} as const;

export const recognitionCopy = {
  number: "08",
  label: "Recognition",
  tagline: "Words & Credentials",
  titleLines: ["Trusted", "voices."],
  testimonialsTitle: "Testimonials",
  certificatesTitle: "Certificates",
  credentialLabel: "View credential",
  certificateFileLabel: "Open certificate PDF",
  issuedLabel: "Issued",
  expiresLabel: "Expires",
  ratingAriaLabel: "Rated {rating} out of 5",
  projectLabel: "Project",
} as const;

export const workFeatureCopy = {
  metricsLabel: "Project metrics",
  beforeAfterLabel: "Before & after",
  beforeAfterHint:
    "Drag the handle, use the arrow keys, or swipe to compare the two states.",
  beforeAfterAriaLabel: "Before and after comparison",
  timelineLabel: "Project timeline",
  caseStudyHeadings: {
    challenge: "Challenge",
    solution: "Solution",
    impact: "Impact",
    responsibilities: "Responsibilities",
    technologies: "Technologies",
    lessonsLearned: "Lessons learned",
  },
  testimonialsLabel: "What the client says",
  github: {
    label: "Repository",
    stars: "Stars",
    forks: "Forks",
    language: "Language",
    updated: "Last update",
    loading: "Loading repository stats...",
    error: "Repository stats are unavailable right now.",
    rateLimited: "GitHub rate limit reached. Please try again later.",
    openRepo: "Open repository",
  },
} as const;

export const ctaCopy = {
  topLeft: "Next step",
  topRight: "Available for select work",
  titleLines: ["Let's", "Deploy", "Together"],
  supporting: site.tagline,
  supportingSecondary:
    "Have a role, a product, or a stubborn system that needs a calmer release? Let's talk about what you are building.",
  button: "Contact Now",
  locationPrefix: "Location /",
  rolePrefix: "Role /",
  githubLabel: "GitHub",
} as const;

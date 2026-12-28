export type ProseBlock = {
  type: "prose";
  heading: string;
  text: string;
};

export type ImageBlock = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

export type DemoBlock = { type: "demo" };

export type CaseBlock = ProseBlock | ImageBlock | DemoBlock;

export type CoverVideo = {
  src: string;
  /** Second of the video used as the still preview frame. */
  frame: number;
  title: string;
  label: string;
};

export type WorkLink = {
  label: string;
  url: string;
};

export type WorkCategory =
  | "MOBILE & APP DESIGN"
  | "WEB & APP DESIGN"
  | "WEBSITE DESIGN"
  | "SYSTEM DESIGN";

export type ProjectMetric = {
  label: string;
  value: string;
  unit?: string;
  description?: string;
};

export type ProjectTimelineEntry = {
  date: string;
  title: string;
  description: string;
  image?: string;
};

export type BeforeAfter = {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAlt: string;
  afterAlt: string;
};

export type CaseStudyNarrative = {
  challenge: string;
  solution: string;
  impact: string;
  responsibilities: string[];
  technologies: string[];
  lessonsLearned: string;
};

export type CaptionedImage = { src: string; alt: string; caption: string };

export type Work = {
  slug: string;
  title: string;
  category: WorkCategory;
  date: string;
  year: string;
  client: string;
  duration: string;
  summary: string;
  livePreview?: string;
  livePreviewLabel?: string;
  links?: WorkLink[];
  coverVideo?: CoverVideo;
  cover: string;
  coverAlt: string;
  cardCover?: string;
  cardTitle?: string;
  cardLabel?: string;
  gallery: string[];
  headerImages: CaptionedImage[];
  howItWorks: string[];
  documentation: CaptionedImage[];
  demoEnabled: boolean;
  body: CaseBlock[];
  tags: string[];
  featured: boolean;
  metrics: ProjectMetric[];
  timeline: ProjectTimelineEntry[];
  beforeAfter?: BeforeAfter;
  caseStudy?: CaseStudyNarrative;
  repoUrl?: string;
  githubStats: boolean;
};

export type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  period: string;
  start: string;
  end: string;
  description: string;
  current?: boolean;
};

export type Service = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export type About = {
  kicker: string;
  title: string[];
  statement: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
  image: string;
  imageAlt: string;
  imageCaption: string;
};

export type Tool = {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  description: string;
};

export type Client = {
  name: string;
  sector: string;
};

export type ApproachPhase = {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
};

export type SocialIcon =
  "instagram" | "linkedin" | "x" | "github" | "website" | (string & {});

export type SocialLink = {
  label: string;
  handle: string;
  url: string;
  icon: SocialIcon;
};

export type ResumeOption = {
  id: string;
  label: string;
  url: string;
  filename: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  testimonial: string;
  rating: number;
  projectSlug: string;
  featured: boolean;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  year: string;
  expiryDate: string;
  credentialUrl: string;
  image: string;
  pdf: string;
  featured: boolean;
};

export type ContactInfoItem =
  | { label: string; type: "socials" }
  | { label: string; lines: string[]; href?: string };

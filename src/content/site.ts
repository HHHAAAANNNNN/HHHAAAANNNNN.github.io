import siteData from "./data/site.json";
import type { SocialLink } from "../types";

export const site = {
  ...siteData,
  resumePages: siteData.resumePages as readonly string[],
  description:
    "Porto is the personal portfolio of Farhan Nugraha — a software engineer and DevOps practitioner building reliable systems, useful interfaces, and calm deployments.",
  metaTitle: "Farhan Nugraha — Software Engineer & DevOps",
  keywords: [
    "Farhan Nugraha",
    "Porto",
    "software engineer",
    "DevOps",
    "portfolio",
    "Telkom University",
  ],
  copyright: "©2027 Farhan portofolio",
  skipLink: "Skip to content",
  clock: {
    prefix: "LOCAL/",
    ariaLabel: "Local time in Jakarta (WIB)",
  },
  nav: {
    ariaLabel: "Primary navigation",
    homeAria: "Farhan Nugraha — home",
    cta: "Contact Now",
    contactHref: "/contact",
  },
  footer: {
    note: "Software Engineer / DevOps",
    backToTop: "Back To Top",
    wordmarkLabel: "FARHAN",
  },
  notFound: {
    eyebrow: "Error 404",
    title: "Wrong turn.",
    description:
      "This page is not part of the deployment. Head back to the homepage or browse the selected work instead.",
    homeCta: "Back Home",
    workCta: "View Work",
    workHref: "/work",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
] as const;

export const socials: SocialLink[] = siteData.socials as SocialLink[];

export const githubUrl = siteData.githubUrl;

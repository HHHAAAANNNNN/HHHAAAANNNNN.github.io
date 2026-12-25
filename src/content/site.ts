import siteData from "./data/site.json";
import type { SocialLink } from "../types";

export const site = {
  ...siteData,
  resumePages: Array.isArray(siteData.resumePages)
    ? (siteData.resumePages as readonly string[])
    : [],
  description: `${siteData.productName} is the personal portfolio of ${siteData.name} — a software engineer and DevOps practitioner building reliable systems, useful interfaces, and calm deployments.`,
  metaTitle: `${siteData.name} — Software Engineer & DevOps`,
  keywords: [
    siteData.name,
    siteData.productName,
    "software engineer",
    "DevOps",
    "portfolio",
    "Telkom University",
  ].filter(Boolean),
  copyright: "©2027 Farhan portofolio",
  skipLink: "Skip to content",
  clock: {
    prefix: "LOCAL/",
    ariaLabel: "Local time in Jakarta (WIB)",
  },
  nav: {
    ariaLabel: "Primary navigation",
    homeAria: `${siteData.name} — home`,
    cta: "Contact Now",
    contactHref: "/contact",
  },
  footer: {
    note: "Software Engineer / DevOps",
    backToTop: "Back To Top",
    wordmarkLabel: String(siteData.shortName || siteData.name).toUpperCase(),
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

export const socials: SocialLink[] = Array.isArray(siteData.socials)
  ? (siteData.socials as SocialLink[])
  : [];

export const githubUrl = siteData.githubUrl;

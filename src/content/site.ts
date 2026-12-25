import siteData from "./data/site.json";
import type { SocialIcon, SocialLink } from "../types";
import { asRecord, records, text, textList } from "./normalize";

const raw = asRecord(siteData);

const name = text(raw.name, "Portfolio");
const shortName = text(raw.shortName, name);
const productName = text(raw.productName, shortName);
const role = text(raw.role);
const tagline = text(raw.tagline);
const location = text(raw.location);
const availability = text(raw.availability);
const email = text(raw.email);
const resumeUrl = text(raw.resumeUrl);
const resumePages = textList(raw.resumePages);
const resumeFilename =
  text(raw.resumeFilename) ||
  (resumeUrl ? resumeUrl.split("/").pop() ?? "" : "");
const siteUrl = text(raw.siteUrl);
const githubUrl = text(raw.githubUrl);
const whatsappUrl = text(raw.whatsappUrl);

function validTimeZone(value: string): string {
  if (!value) return "Asia/Jakarta";
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone: value }).format();
    return value;
  } catch {
    return "Asia/Jakarta";
  }
}

const timeZone = validTimeZone(text(raw.timeZone));

const socialIcons: readonly SocialIcon[] = [
  "instagram",
  "linkedin",
  "x",
  "github",
];

function isSocialIcon(value: unknown): value is SocialIcon {
  return (
    typeof value === "string" &&
    (socialIcons as readonly string[]).includes(value)
  );
}

export const socials: SocialLink[] = records(raw.socials)
  .map((item): SocialLink => {
    const label = text(item.label);
    const icon: SocialIcon = isSocialIcon(item.icon)
      ? item.icon
      : isSocialIcon(label.toLowerCase())
        ? (label.toLowerCase() as SocialIcon)
        : "github";

    return {
      label: label || icon,
      handle: text(item.handle),
      url: text(item.url),
      icon,
    };
  })
  .filter((social) => social.url !== "");

export const site = {
  name,
  shortName,
  productName,
  role,
  tagline,
  location,
  availability,
  email,
  resumeUrl,
  resumeFilename,
  resumePages,
  timeZone,
  siteUrl,
  githubUrl,
  whatsappUrl,
  description: `${productName} is the personal portfolio of ${name} — a software engineer and DevOps practitioner building reliable systems, useful interfaces, and calm deployments.`,
  metaTitle: `${name} — Software Engineer & DevOps`,
  keywords: [
    name,
    productName,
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
    homeAria: `${name} — home`,
    cta: "Contact Now",
    contactHref: "/contact",
  },
  footer: {
    note: "Software Engineer / DevOps",
    backToTop: "Back To Top",
    wordmarkLabel: shortName.toUpperCase(),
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

export { githubUrl };

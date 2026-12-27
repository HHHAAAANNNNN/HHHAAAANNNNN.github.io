import siteData from "./data/site.json";
import type { ResumeOption, SocialLink } from "../types";
import { featureEnabled } from "./features";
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
  (resumeUrl ? (resumeUrl.split("/").pop() ?? "") : "");
const siteUrl = text(raw.siteUrl);
const githubUrl = text(raw.githubUrl);
const whatsappUrl = text(raw.whatsappUrl);

const availabilityOptions = [
  "Available for work",
  "Freelance",
  "Open to collaboration",
  "Unavailable",
] as const;

const rawAvailabilityStatus = text(raw.availabilityStatus);
const availabilityStatus = (availabilityOptions as readonly string[]).includes(
  rawAvailabilityStatus,
)
  ? rawAvailabilityStatus
  : "";

function fileNameOf(path: string): string {
  return path.split("/").pop() ?? "";
}

function isPdf(value: string): boolean {
  return /\.pdf(?:$|[?#])/i.test(value);
}

/**
 * CV list for the picker. `resumeUrl` stays the main CV, then the optional
 * `resumes` repeater adds language or role variants. The first entry is always
 * the main CV so the preview and download keep working with the old data.
 */
function buildResumeOptions(): ResumeOption[] {
  const options: ResumeOption[] = [];

  if (resumeUrl) {
    options.push({
      id: "primary",
      label: text(raw.resumeLabel, "Main CV"),
      url: resumeUrl,
      filename: resumeFilename,
    });
  }

  if (!featureEnabled("site", "resumes")) return options;

  records(raw.resumes).forEach((entry, index) => {
    const url = text(entry.file);
    if (!url || !isPdf(url)) return;
    if (options.some((option) => option.url === url)) return;
    options.push({
      id: `resume-${index + 1}`,
      label: text(entry.label, `CV ${index + 1}`),
      url,
      filename: text(entry.filename, fileNameOf(url)),
    });
  });

  return options;
}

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

const socialIcons = [
  "instagram",
  "linkedin",
  "x",
  "github",
  "website",
] as const;

export interface SocialPlatform extends SocialLink {
  icon: string;
}

/** Repeater-driven social links; the order in JSON is the display order. */
export const socials: SocialPlatform[] = featureEnabled("site", "socials")
  ? records(raw.socials)
      .map((item): SocialPlatform => {
        const label = text(item.label);
        const rawIcon = text(item.icon).toLowerCase();
        const icon = (socialIcons as readonly string[]).includes(rawIcon)
          ? rawIcon
          : (socialIcons as readonly string[]).includes(label.toLowerCase())
            ? label.toLowerCase()
            : rawIcon || "website";

        return {
          label: label || icon,
          handle: text(item.handle),
          url: text(item.url),
          icon,
        };
      })
      .filter((social) => social.url !== "")
  : [];

export const resumeOptions: ResumeOption[] = buildResumeOptions();

export const site = {
  name,
  shortName,
  productName,
  role,
  tagline,
  location,
  availability,
  /** Optional status label; only shown when no free-text availability is set. */
  availabilityStatus,
  availabilityLabel: availability || availabilityStatus,
  email,
  resumeUrl,
  resumeFilename,
  resumePages,
  resumeOptions,
  timeZone,
  siteUrl,
  githubUrl,
  whatsappUrl,
  profileImage: text(raw.profileImage),
  inspirationUrl: text(raw.inspirationUrl),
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

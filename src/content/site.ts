import type { SocialLink } from "../types";

export const site = {
  name: "Farhan Nugraha",
  shortName: "FARHAN",
  productName: "Porto",
  tagline: "Building reliable systems, one deploy at a time :)",
  role: "Junior Software Engineer + DevOps Engineer",
  location: "Jakarta, Indonesia",
  availability: "Available Nationwide in Indonesia",
  email: "farhannugrahasp@gmail.com",
  phone: "+62 81238474150",
  phoneHref: "tel:+6281238474150",
  resumeUrl: "/resume.pdf",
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
  xUrl: "https://x.com/mightbefar_",
  timeZone: "Asia/Jakarta",
  siteUrl: "https://hhhaaaannnnn.github.io",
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

export const socials: SocialLink[] = [
  {
    label: "Instagram",
    handle: "@mightbefar_",
    url: "https://www.instagram.com/mightbefar_/",
    icon: "instagram",
  },
  {
    label: "LinkedIn",
    handle: "farhan-nugraha-175378393",
    url: "https://www.linkedin.com/in/farhan-nugraha-175378393/",
    icon: "linkedin",
  },
  {
    label: "X / Twitter",
    handle: "@mightbefar_",
    url: "https://x.com/mightbefar_",
    icon: "x",
  },
];

export const githubUrl = "https://github.com/HHHAAAANNNNN";

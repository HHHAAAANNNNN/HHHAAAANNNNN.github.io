import type { ContactInfoItem } from "../types";

export const contact = {
  metaTitle: "Contact",
  metaDescription:
    "Get in touch with Farhan Nugraha — open to software engineering roles, DevOps work, and product collaborations.",
  eyebrow: "Contact",
  title: "Let's connect!",
  intro:
    "Whether you have a role in mind, a product to build, or simply want to compare notes on systems and deployment, send a note. I read every message and usually reply within a couple of days.",
  formNote:
    "Tell me a little about the project, role, or question. Required fields are marked with an asterisk.",
  fields: {
    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "A few lines about what you have in mind…",
    submit: "Submit Now",
    sent: "Ready to send",
    requiredMark: "*",
  },
  mailto: {
    subjectPrefix: "Portfolio enquiry",
    bodyIntro: "New message from the Porto contact form:",
    openDraftAgain: "Open Email Draft Again",
    sendAnother: "Edit Message",
  },
  honeypotLabel: "Leave this field empty",
  success:
    "Your email app has opened with the message ready to send — just hit send. If nothing opened, use the button below or email me directly.",
  error:
    "Your browser could not open an email draft. Please email me directly using the address below, or try again.",
  info: [
    {
      label: "Follow Me",
      type: "socials",
    },
    {
      label: "Current Location",
      lines: ["Jakarta", "Indonesia"],
    },
    {
      label: "Phone",
      lines: ["+62 81238474150"],
      href: "tel:+6281238474150",
    },
    {
      label: "Email",
      lines: ["farhannugrahasp@gmail.com"],
      href: "mailto:farhannugrahasp@gmail.com",
    },
  ] satisfies ContactInfoItem[],
  sideMeta: {
    availability: "Available Nationwide in Indonesia",
    responseTime: "Usually replies within 2–3 days",
    locationLabel: "Local time",
    locationValue: "Jakarta, Indonesia (WIB / GMT+7)",
  },
  socialsTitle: "Elsewhere",
  socialsNote: "The fastest way to reach me is the form. For quicker hellos, use one of these.",
} as const;

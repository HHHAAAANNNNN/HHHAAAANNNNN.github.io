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
    sending: "Sending…",
    sent: "Sent",
    requiredMark: "*",
  },
  honeypotLabel: "Leave this field empty",
  success: "Message received. Thanks for reaching out — I'll get back to you soon.",
  error:
    "Something got in the way of sending that message. Please try again, or email me directly.",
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

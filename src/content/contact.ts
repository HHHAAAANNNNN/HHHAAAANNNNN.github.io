import type { ContactInfoItem } from "../types";
import { site, socials } from "./site";

const locationLines = site.location
  .split(",")
  .map((part) => part.trim())
  .filter(Boolean);
const localTimeValue = [site.location, "(WIB / GMT+7)"]
  .filter(Boolean)
  .join(" ");

const info: ContactInfoItem[] = [];
if (socials.length) {
  info.push({ label: "Follow Me", type: "socials" });
}
if (locationLines.length) {
  info.push({ label: "Current Location", lines: locationLines });
}
if (site.whatsappUrl) {
  info.push({
    label: "WhatsApp",
    lines: ["Contact Me on Whatsapp"],
    href: site.whatsappUrl,
  });
}
if (site.email) {
  info.push({
    label: "Email",
    lines: [site.email],
    href: `mailto:${site.email}`,
  });
}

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
    messagePlaceholder: "A few lines about what you have in mind.",
    submit: "Submit Now",
    sent: "Ready to send",
    requiredMark: "*",
  },
  mailto: {
    subjectPrefix: "Portfolio enquiry",
    bodyIntro: "New message from the Porto contact form:",
    openDraftAgain: "Open Email Draft Again",
    useMailApp: "Use my email app instead",
    sendAnother: "Edit Message",
  },
  honeypotLabel: "Leave this field empty",
  success:
    "A new tab has opened with your message ready to send — just hit send. If nothing opened, allow pop-ups, use the button below, or email me directly.",
  error:
    "Your browser could not open an email draft. Please email me directly using the address below, or try again.",
  info,
  sideMeta: {
    availability: site.availability,
    responseTime: "Usually replies within 2-3 days",
    locationLabel: "Local time",
    locationValue: localTimeValue || "WIB / GMT+7",
  },
  socialsTitle: "Elsewhere",
  socialsNote:
    "The fastest way to reach me is the form. For quicker hellos, use one of these.",
} as const;

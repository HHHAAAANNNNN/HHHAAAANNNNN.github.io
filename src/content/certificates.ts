import certificatesData from "./data/certificates.json";
import type { Certificate } from "../types";
import { featureEnabled } from "./features";
import { enabled, records, text } from "./normalize";

function normalize(value: unknown): Certificate[] {
  const items: Certificate[] = [];

  records(value).forEach((entry, index) => {
    if (!enabled(entry.enabled)) return;

    const title = text(entry.title);
    if (!title) return;

    items.push({
      id: text(entry.id, `certificate-${index + 1}`),
      title,
      issuer: text(entry.issuer),
      issueDate: text(entry.issueDate),
      year: text(entry.year, text(entry.issueDate).slice(0, 4)),
      expiryDate: text(entry.expiryDate),
      credentialUrl: text(entry.credentialUrl),
      image: text(entry.image),
      pdf: text(entry.pdf),
      featured: entry.featured === true,
    });
  });

  return items;
}

export const certificates: Certificate[] = featureEnabled("certificates")
  ? normalize(certificatesData)
  : [];

export const featuredCertificates: Certificate[] = certificates.filter(
  (item) => item.featured,
);

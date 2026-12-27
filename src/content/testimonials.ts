import testimonialsData from "./data/testimonials.json";
import type { Testimonial } from "../types";
import { featureEnabled } from "./features";
import { clampedNumber, enabled, records, richText, text } from "./normalize";

function normalize(value: unknown): Testimonial[] {
  const items: Testimonial[] = [];

  records(value).forEach((entry, index) => {
    if (!enabled(entry.enabled)) return;

    const name = text(entry.name);
    const testimonial = richText(entry.testimonial);
    if (!name || !testimonial) return;

    items.push({
      id: text(entry.id, `testimonial-${index + 1}`),
      name,
      role: text(entry.role),
      company: text(entry.company),
      avatar: text(entry.avatar),
      testimonial,
      rating: Math.round(clampedNumber(entry.rating, 0, 5, 0)),
      projectSlug: text(entry.projectSlug),
      featured: entry.featured === true,
    });
  });

  return items;
}

export const testimonials: Testimonial[] = featureEnabled("testimonials")
  ? normalize(testimonialsData)
  : [];

export const featuredTestimonials: Testimonial[] = testimonials.filter(
  (item) => item.featured,
);

export function getTestimonialsForWork(slug: string): Testimonial[] {
  if (!slug) return [];
  return testimonials.filter((item) => item.projectSlug === slug);
}

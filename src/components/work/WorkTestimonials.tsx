import Reveal from "@/components/ui/Reveal";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { workFeatureCopy } from "@/content/home";
import { getTestimonialsForWork } from "@/content/testimonials";
import type { Work } from "@/types";

export default function WorkTestimonials({ work }: { work: Work }) {
  const items = getTestimonialsForWork(work.slug);
  if (!items.length) return null;

  return (
    <section
      aria-label={workFeatureCopy.testimonialsLabel}
      className="container-page mt-12 sm:mt-16"
    >
      <div className="mx-auto max-w-[880px] border-t border-line pt-6">
        <p className="micro">{workFeatureCopy.testimonialsLabel}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {items.map((testimonial) => (
            <Reveal key={testimonial.id}>
              <TestimonialCard
                testimonial={testimonial}
                projectTitle={work.title}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

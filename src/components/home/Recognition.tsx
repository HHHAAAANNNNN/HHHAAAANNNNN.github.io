import Image from "next/image";
import { ArrowUpRight } from "iconoir-react";
import Reveal from "@/components/ui/Reveal";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { featuredCertificates } from "@/content/certificates";
import { recognitionCopy } from "@/content/home";
import { featuredTestimonials } from "@/content/testimonials";
import { asset } from "@/lib/asset";

function formatDate(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/**
 * Home section for testimonials and certificates. It returns nothing while
 * both lists are empty, so the page keeps its original look.
 */
export default function Recognition() {
  const hasTestimonials = featuredTestimonials.length > 0;
  const hasCertificates = featuredCertificates.length > 0;

  if (!hasTestimonials && !hasCertificates) return null;

  return (
    <section
      id="recognition"
      className="section scroll-mt-20 border-t border-line"
    >
      <div className="container-page">
        <Reveal>
          <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
            <p className="section-label flex items-center gap-3">
              <span className="text-white">{recognitionCopy.number}</span>
              <span aria-hidden="true">{"//"}</span>
              <span>{recognitionCopy.label}</span>
            </p>
            <p className="section-label text-right">
              {recognitionCopy.tagline}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal variant="clip" duration={0.95}>
              <h2 className="text-[clamp(34px,4.1vw,58px)] leading-[0.88] font-semibold tracking-[-0.025em] text-white uppercase">
                {recognitionCopy.titleLines[0]}
                <br />
                {recognitionCopy.titleLines[1]}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {hasTestimonials ? (
              <div>
                <p className="micro">{recognitionCopy.testimonialsTitle}</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {featuredTestimonials.map((testimonial) => (
                    <Reveal key={testimonial.id}>
                      <TestimonialCard testimonial={testimonial} />
                    </Reveal>
                  ))}
                </div>
              </div>
            ) : null}

            {hasCertificates ? (
              <div className={hasTestimonials ? "mt-10" : ""}>
                <p className="micro">{recognitionCopy.certificatesTitle}</p>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {featuredCertificates.map((certificate) => {
                    const issued = formatDate(certificate.issueDate);
                    const expires = formatDate(certificate.expiryDate);

                    return (
                      <Reveal key={certificate.id}>
                        <li className="flex h-full flex-col border border-line">
                          {certificate.image ? (
                            <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-surface">
                              <Image
                                src={asset(certificate.image)}
                                alt={certificate.title}
                                fill
                                loading="lazy"
                                sizes="(max-width: 640px) 100vw, 320px"
                                className="object-cover"
                              />
                            </div>
                          ) : null}

                          <div className="flex flex-1 flex-col gap-2 p-5">
                            <p className="text-[16px] leading-tight font-semibold text-white">
                              {certificate.title}
                            </p>
                            {certificate.issuer ? (
                              <p className="micro normal-case">
                                {certificate.issuer}
                              </p>
                            ) : null}
                            {issued || expires ? (
                              <p className="micro normal-case text-dim">
                                {issued
                                  ? `${recognitionCopy.issuedLabel} ${issued}`
                                  : ""}
                                {issued && expires ? " · " : ""}
                                {expires
                                  ? `${recognitionCopy.expiresLabel} ${expires}`
                                  : ""}
                              </p>
                            ) : null}

                            <div className="mt-auto flex flex-wrap gap-3 pt-3">
                              {certificate.credentialUrl ? (
                                <a
                                  href={certificate.credentialUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="link-arrow text-[11px]"
                                >
                                  {recognitionCopy.credentialLabel}
                                  <ArrowUpRight
                                    width={14}
                                    height={14}
                                    aria-hidden="true"
                                  />
                                </a>
                              ) : null}
                              {certificate.pdf ? (
                                <a
                                  href={asset(certificate.pdf)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="link-arrow text-[11px]"
                                >
                                  {recognitionCopy.certificateFileLabel}
                                  <ArrowUpRight
                                    width={14}
                                    height={14}
                                    aria-hidden="true"
                                  />
                                </a>
                              ) : null}
                            </div>
                          </div>
                        </li>
                      </Reveal>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

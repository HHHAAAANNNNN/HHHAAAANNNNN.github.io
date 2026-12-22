import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import BrandIcon from "@/components/ui/BrandIcon";
import { githubUrl, site, socials } from "@/content/site";
import { ctaCopy } from "@/content/home";

const ctaSocials = socials.filter((social) =>
  ["instagram", "linkedin"].includes(social.icon),
);

export default function CTA() {
  return (
    <section
      id="contact-cta"
      className="section relative overflow-hidden border-t border-line"
    >
      <div className="container-page">
        <div className="micro flex items-center justify-between gap-4 border-b border-line pb-4">
          <span>{ctaCopy.topLeft}</span>
          <span>{ctaCopy.topRight}</span>
        </div>

        <h2 className="mt-10 text-[clamp(50px,10.5vw,132px)] leading-[0.82] font-semibold tracking-[-0.04em] text-white uppercase">
          {ctaCopy.titleLines.map((line, index) => (
            <span key={line}>
              {line}
              {index < ctaCopy.titleLines.length - 1 ? <br /> : null}
            </span>
          ))}
        </h2>

        <div className="mt-10 grid gap-8 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="max-w-[34ch] text-[clamp(20px,2.2vw,28px)] leading-[1.2] text-white">
              {ctaCopy.supporting}
            </p>
            <p className="body-copy mt-4">{ctaCopy.supportingSecondary}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link href={site.nav.contactHref} className="btn-pill btn-pill--solid">
              {ctaCopy.button}
              <ArrowUpRight width={16} height={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <p className="micro">
              <span className="text-white">{ctaCopy.locationPrefix} </span>
              {site.location}
            </p>
            <p className="micro">
              <span className="text-white">{ctaCopy.rolePrefix} </span>
              {site.role}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="micro text-white transition-colors hover:text-muted"
            >
              {site.email}
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            {ctaSocials.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--compact"
              >
                <BrandIcon name={social.icon} className="h-4 w-4" />
                {social.label}
              </a>
            ))}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill--compact"
            >
              <BrandIcon name="github" className="h-4 w-4" />
              {ctaCopy.githubLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

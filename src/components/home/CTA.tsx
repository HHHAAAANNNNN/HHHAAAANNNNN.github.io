import Link from "next/link";
import Image from "next/image";
import { asset } from "@/lib/asset";
import { ArrowUpRight } from "iconoir-react";
import BrandIcon from "@/components/ui/BrandIcon";
import Reveal from "@/components/ui/Reveal";
import ScrollShift from "@/components/ui/ScrollShift";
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

        <h2 className="mt-10 overflow-hidden text-[clamp(50px,10.5vw,132px)] leading-[0.84] font-semibold tracking-[-0.04em] text-white uppercase">
          {ctaCopy.titleLines.map((line, index) => (
            <ScrollShift
              key={line}
              xFrom={index % 2 === 0 ? -24 : 24}
              xTo={index % 2 === 0 ? 12 : -12}
              offset={["start end", "end center"]}
            >
              <Reveal
                variant="clip"
                duration={0.95}
                delay={index * 0.08}
                distance={26}
              >
                <span className="block">{line}</span>
              </Reveal>
            </ScrollShift>
          ))}
        </h2>

        <div className="mt-10 grid gap-8 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-7">
            {site.profileImage ? (
              <div className="relative aspect-[2/3] w-32 shrink-0 overflow-hidden border border-line sm:w-40">
                <Image
                  src={asset(site.profileImage)}
                  alt={site.name}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            ) : null}
            <div>
              <p className="max-w-[34ch] text-[clamp(20px,2.2vw,28px)] leading-[1.2] text-white">
                {ctaCopy.supporting}
              </p>
              <p className="body-copy mt-4">{ctaCopy.supportingSecondary}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href={site.nav.contactHref}
              className="btn-pill btn-pill--solid"
            >
              {ctaCopy.button}
              <ArrowUpRight width={16} height={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-8 border-t border-line pt-7 lg:grid-cols-12 lg:items-end">
          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="micro">
                {ctaCopy.locationPrefix.replace(/\s*\/\s*$/, "")}
              </p>
              <p className="mt-1.5 text-[15px] leading-snug text-white">
                {site.location}
              </p>
            </div>
            <div>
              <p className="micro">
                {ctaCopy.rolePrefix.replace(/\s*\/\s*$/, "")}
              </p>
              <p className="mt-1.5 text-[15px] leading-snug text-white">
                {site.role}
              </p>
            </div>
            {site.email ? (
              <div>
                <p className="micro">Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline mt-1.5 [overflow-wrap:anywhere] text-[15px] leading-snug text-white"
                >
                  {site.email}
                </a>
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2.5 lg:col-span-5 lg:justify-end">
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
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--compact"
              >
                <BrandIcon name="github" className="h-4 w-4" />
                {ctaCopy.githubLabel}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

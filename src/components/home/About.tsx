import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import Reveal from "@/components/ui/Reveal";
import Parallax from "@/components/ui/Parallax";
import ScrollShift from "@/components/ui/ScrollShift";
import SectionHeader from "@/components/layout/SectionHeader";
import ResumePreview from "./ResumePreview";
import { about } from "@/content/services";
import { aboutCopy } from "@/content/home";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";

export default function About() {
  return (
    <section id="about" className="section scroll-mt-20 border-t border-line">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number={aboutCopy.number}
            label={aboutCopy.label}
            tagline={aboutCopy.tagline}
            title={
              <>
                {aboutCopy.kicker}
                <br />
                {aboutCopy.titleLine}
              </>
            }
          />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal
            className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
            variant="scale"
            duration={1.05}
          >
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                <Parallax
                  className="h-full w-full"
                  offset={22}
                  scaleFrom={1.16}
                  scaleTo={1.12}
                >
                  <Image
                    src={asset(about.image)}
                    alt={about.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top grayscale transition-[filter,transform] duration-700 ease-out hover:scale-[1.02] hover:grayscale-0"
                  />
                </Parallax>
              </div>
              <figcaption className="micro flex items-center justify-between gap-4 border-x border-b border-line px-4 py-3">
                <span>{aboutCopy.figureCaptionLeft}</span>
                <span>{aboutCopy.figureCaptionRight}</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1} duration={0.95}>
            <ScrollShift yFrom={20} yTo={-20}>
              <Reveal variant="clip" duration={1.0}>
                <p className="text-[clamp(34px,4.9vw,64px)] leading-[0.98] font-medium tracking-[-0.03em] text-balance text-white">
                  {about.statement}
                </p>
              </Reveal>
            </ScrollShift>

            <div className="mt-8 grid gap-5 border-t border-line pt-6">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="body-copy">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="micro">{fact.label}</dt>
                  <dd className="mt-1.5 text-[16px] leading-snug text-white">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {site.resumeUrl ? (
              <ResumePreview />
            ) : (
              <Link href={site.nav.contactHref} className="btn-pill mt-10">
                {aboutCopy.resumeRequestLabel}
                <ArrowUpRight width={16} height={16} aria-hidden="true" />
              </Link>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

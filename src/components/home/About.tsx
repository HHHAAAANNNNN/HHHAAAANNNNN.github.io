import Image from "next/image";
import { Download } from "iconoir-react";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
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
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="relative aspect-[4/5] overflow-hidden border border-line bg-surface">
                <Parallax>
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

          <Reveal className="lg:col-span-7" delay={0.08}>
            <p className="text-[clamp(34px,4.9vw,64px)] leading-[0.98] font-medium tracking-[-0.03em] text-white">
              {about.statement}
            </p>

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

            <a
              href={asset(site.resumeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-10"
            >
              {aboutCopy.resumeLabel}
              <Download width={18} height={18} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

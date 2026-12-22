import Image from "next/image";
import { ArrowUpRight } from "iconoir-react";
import Parallax from "@/components/ui/Parallax";
import { workIndex } from "@/content/works";
import type { Work } from "@/types";
import { asset } from "@/lib/asset";

export default function CaseStudyHeader({ work }: { work: Work }) {
  const isSvg = work.cover.toLowerCase().endsWith(".svg");

  return (
    <header className="pt-8 sm:pt-12">
      <div className="container-page">
        <div className="micro flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <span>
            {workIndex.datePrefix} {work.date}
          </span>
          <span>{work.category}</span>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="text-[clamp(38px,5.8vw,80px)] leading-[0.9] font-semibold tracking-[-0.035em] text-balance text-white">
              {work.title}
            </h1>
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-4">
            <p className="body-copy">{work.summary}</p>
            {work.livePreview ? (
              <a
                href={work.livePreview}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill btn-pill--solid"
              >
                {workIndex.livePreviewLabel}
                <ArrowUpRight width={16} height={16} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <figure className="container-page mt-10 sm:mt-14">
        <div className="relative aspect-[960/459] overflow-hidden border border-line bg-[#080808]">
          {isSvg ? (
            <Image
              src={asset(work.cover)}
              alt={work.coverAlt}
              fill
              priority
              sizes="(max-width: 1260px) 100vw, 1200px"
              className="object-contain"
            />
          ) : (
            <Parallax
              className="h-full w-full"
              offset={16}
              scaleFrom={1.18}
              scaleTo={1.12}
            >
              <Image
                src={asset(work.cover)}
                alt={work.coverAlt}
                fill
                priority
                sizes="(max-width: 1260px) 100vw, 1200px"
                className="object-cover"
              />
            </Parallax>
          )}
        </div>
        <figcaption className="micro mt-3 flex items-center justify-between gap-4">
          <span>{workIndex.coverCaption}</span>
          <span>{work.year}</span>
        </figcaption>
      </figure>
    </header>
  );
}

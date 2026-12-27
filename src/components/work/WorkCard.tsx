import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import type { Work } from "@/types";
import { asset } from "@/lib/asset";
import CoverVideo from "./CoverVideo";
import { works, workIndex } from "@/content/works";

type WorkCardProps = {
  work: Work;
  index?: string;
  sizes?: string;
};

export default function WorkCard({
  work,
  index,
  sizes = "(max-width: 810px) 100vw, 50vw",
}: WorkCardProps) {
  return (
    <Link
      href={`/work/${work.slug}`}
      data-cursor="VIEW"
      className="group block"
    >
      <div className="relative aspect-[960/459] overflow-hidden border border-line bg-surface">
        {work.coverVideo && !work.headerImages.length ? (
          <CoverVideo
            video={work.coverVideo}
            index={String(works.indexOf(work) + 1).padStart(2, "0")}
            total={String(works.length).padStart(2, "0")}
            category={work.category}
            ariaLabel={work.coverAlt}
            className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          />
        ) : work.cover ? (
          <Image
            src={asset(work.cover)}
            alt={work.coverAlt}
            fill
            sizes={sizes}
            className={`${work.demoEnabled ? "object-contain" : "object-cover"} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-6 text-center">
            <span className="micro text-muted normal-case">
              {workIndex.coverPlaceholder}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start justify-between gap-5 border-t border-line pt-3.5">
        <div className="min-w-0">
          <div className="micro mb-2 flex items-center gap-2.5">
            {index ? <span className="text-white">{index}</span> : null}
            {index ? <span aria-hidden="true">{"//"}</span> : null}
            <span>{work.category}</span>
          </div>
          <h3 className="text-[clamp(19px,1.9vw,24px)] leading-[1.16] font-semibold text-balance text-white transition-colors duration-300 group-hover:text-white/80">
            <span className="link-underline">{work.title}</span>
          </h3>
        </div>
        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-line text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
          <ArrowUpRight
            width={18}
            height={18}
            aria-hidden="true"
            className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "iconoir-react";
import Parallax from "@/components/motion/Parallax";
import type { Work } from "@/types";
import { asset } from "@/lib/asset";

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
    <Link href={`/work/${work.slug}`} className="group block">
      <div className="relative aspect-[960/459] overflow-hidden border border-line bg-surface">
        <Parallax>
          <Image
            src={asset(work.cover)}
            alt={work.coverAlt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Parallax>
        {index ? (
          <span className="micro absolute top-4 left-4 border border-line bg-background px-2.5 py-1 text-white">
            {index}
          </span>
        ) : null}
      </div>

      <div className="mt-4 flex items-start justify-between gap-5 border-t border-line pt-3">
        <div>
          <h3 className="text-[clamp(19px,2vw,24px)] leading-[1.15] font-semibold text-white decoration-1 underline-offset-4 group-hover:underline">
            {work.title}
          </h3>
          <p className="micro mt-2">{work.category}</p>
        </div>
        <ArrowUpRight
          width={22}
          height={22}
          aria-hidden="true"
          className="mt-1 shrink-0 text-white transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </Link>
  );
}

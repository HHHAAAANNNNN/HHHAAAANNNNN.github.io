import Image from "next/image";
import Marquee from "@/components/layout/Marquee";
import ScrollShift from "@/components/ui/ScrollShift";
import { imageMarquee } from "@/content/story";
import { imageMarqueeCopy } from "@/content/home";
import { asset } from "@/lib/asset";

export default function ImageMarquee() {
  if (!imageMarquee.length) return null;

  return (
    <section
      aria-label={imageMarqueeCopy.ariaLabel}
      className="relative overflow-hidden border-y border-line py-4"
    >
      <ScrollShift xFrom={-28} xTo={28} className="-mx-12 w-[calc(100%+6rem)]">
        <Marquee
          items={imageMarquee}
          duration={38}
          renderItem={(item) => (
            <figure className="mr-4 w-[220px] shrink-0 overflow-hidden border border-line bg-surface sm:w-[280px]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={asset(item.src)}
                  alt={item.alt}
                  fill
                  sizes="280px"
                  className="object-cover grayscale transition duration-700 hover:scale-[1.03] hover:grayscale-0"
                />
              </div>
              <figcaption className="micro flex items-center justify-between gap-2 border-t border-line px-3 py-2.5">
                <span>{imageMarqueeCopy.caption}</span>
                <span aria-hidden="true">?</span>
              </figcaption>
            </figure>
          )}
        />
      </ScrollShift>
    </section>
  );
}

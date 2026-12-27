import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { asset } from "@/lib/asset";
import type { CaptionedImage } from "@/types";

export default function Documentation({
  images,
}: {
  images: CaptionedImage[];
}) {
  if (!images.length) return null;
  return (
    <Reveal>
      <section
        aria-labelledby="documentation-heading"
        className="container-page mt-14 sm:mt-20"
      >
        <div className="mx-auto max-w-[1100px]">
          <h2
            id="documentation-heading"
            className="border-b border-line pb-4 text-[clamp(30px,4.4vw,48px)] font-semibold tracking-[-0.025em] text-white"
          >
            Documentation
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {images.map((image, index) => (
              <figure
                key={image.src + index}
                className={
                  images.length % 2 && index === 0 ? "sm:col-span-2" : ""
                }
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-line bg-surface">
                  <Image
                    src={asset(image.src)}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 550px"
                    className="object-contain"
                  />
                </div>
                <figcaption className="micro mt-3 border-l border-white pl-3 normal-case text-muted">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}

import Image from "next/image";
import ScrollWords from "@/components/motion/ScrollWords";
import Reveal from "@/components/ui/Reveal";
import { gallery, quote } from "@/content/story";
import { quoteCopy } from "@/content/home";
import { asset } from "@/lib/asset";

export default function QuoteGallery() {
  return (
    <section
      id="creativity"
      className="section scroll-mt-20 border-t border-line"
    >
      <div className="container-page">
        <Reveal>
          <div className="flex items-center justify-between gap-6 pb-4 border-b border-line">
            <p className="section-label flex items-center gap-3">
              <span className="text-white">05</span>
              <span aria-hidden="true">{"//"}</span>
              <span>{quote.eyebrow}</span>
            </p>
            <p className="section-label text-right">{quoteCopy.rightLabel}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <Reveal className="flex flex-col justify-between lg:col-span-7">
            <blockquote>
              <p className="text-[clamp(28px,4.4vw,48px)] leading-[0.9] font-semibold tracking-[-0.02em] text-white uppercase">
                <span aria-hidden="true">“</span>
                <ScrollWords text={quote.text} />
                <span aria-hidden="true">”</span>
              </p>
              <footer className="mt-7 text-[16px] text-muted italic">
                {quote.attribution}
              </footer>
            </blockquote>

            <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
              {quoteCopy.supportingParagraphs.map((paragraph) => (
                <p key={paragraph} className="body-copy">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <div className="grid h-full grid-cols-2 gap-3">
              <figure className="relative row-span-2 min-h-[300px] overflow-hidden border border-line bg-surface">
                <Image
                  src={asset(gallery[0].src)}
                  alt={gallery[0].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover object-top grayscale transition duration-700 hover:grayscale-0"
                />
                <figcaption className="micro absolute bottom-3 left-3 border border-line bg-background px-2.5 py-1">
                  {quoteCopy.portraitCaption}
                </figcaption>
              </figure>

              <figure className="relative aspect-square overflow-hidden border border-line bg-surface">
                <Image
                  src={asset(gallery[1].src)}
                  alt={gallery[1].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover grayscale transition duration-700 hover:grayscale-0"
                />
              </figure>

              <figure className="relative aspect-square overflow-hidden border border-line bg-surface">
                <Image
                  src={asset(gallery[2].src)}
                  alt={gallery[2].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover grayscale transition duration-700 hover:grayscale-0"
                />
                <figcaption className="micro absolute right-3 bottom-3 border border-line bg-background px-2.5 py-1">
                  {quoteCopy.impactCaption}
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

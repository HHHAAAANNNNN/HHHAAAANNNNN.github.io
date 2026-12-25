import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Parallax from "@/components/ui/Parallax";
import ScrollShift from "@/components/ui/ScrollShift";
import { gallery, quote, type GalleryImage } from "@/content/story";
import { quoteCopy } from "@/content/home";
import { asset } from "@/lib/asset";

export default function QuoteGallery() {
  if (!quote.text && !gallery.length) return null;

  const portrait: GalleryImage | undefined = gallery[0];
  const wide: GalleryImage | undefined = gallery[1];
  const square: GalleryImage | undefined = gallery[2];
  const hasGallery = Boolean(portrait || wide || square);

  return (
    <section id="creativity" className="section scroll-mt-20 border-t border-line">
      <div className="container-page">
        <Reveal>
          <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
            <p className="section-label flex items-center gap-3">
              <span className="text-white">05</span>
              <span aria-hidden="true">{"//"}</span>
              <span>{quote.eyebrow}</span>
            </p>
            <p className="section-label text-right">{quoteCopy.rightLabel}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <Reveal
            className={`flex flex-col justify-between ${
              hasGallery ? "lg:col-span-7" : "lg:col-span-12"
            }`}
            variant="clip"
            duration={1.0}
          >
            <ScrollShift yFrom={22} yTo={-18}>
              <blockquote>
                <p className="text-[clamp(28px,4.4vw,48px)] leading-[0.9] font-semibold tracking-[-0.02em] text-balance text-white uppercase">
                  <span aria-hidden="true">&quot;</span>
                  {quote.text}
                  <span aria-hidden="true">&quot;</span>
                </p>
                {quote.attribution ? (
                  <footer className="mt-7 text-[16px] text-muted italic">
                    {quote.attribution}
                  </footer>
                ) : null}
              </blockquote>
            </ScrollShift>

            <div className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
              {quoteCopy.supportingParagraphs.map((paragraph) => (
                <p key={paragraph} className="body-copy">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {hasGallery ? (
            <Reveal className="lg:col-span-5" delay={0.08}>
              <ScrollShift yFrom={-16} yTo={16} className="h-full">
                <div className="grid h-full grid-cols-2 gap-3">
                  {portrait ? (
                    <figure className="relative row-span-2 min-h-[300px] overflow-hidden border border-line bg-surface">
                      <Parallax
                        className="h-full w-full"
                        offset={18}
                        scaleFrom={1.16}
                        scaleTo={1.12}
                      >
                        <Image
                          src={asset(portrait.src)}
                          alt={portrait.alt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 22vw"
                          className="object-cover object-top grayscale transition duration-700 hover:grayscale-0"
                        />
                      </Parallax>
                      <figcaption className="micro absolute bottom-3 left-3 border border-line bg-background px-2.5 py-1">
                        {quoteCopy.portraitCaption}
                      </figcaption>
                    </figure>
                  ) : null}

                  {wide ? (
                    <figure className="relative aspect-square overflow-hidden border border-line bg-surface">
                      <Parallax
                        className="h-full w-full"
                        offset={10}
                        scaleFrom={1.18}
                        scaleTo={1.14}
                      >
                        <Image
                          src={asset(wide.src)}
                          alt={wide.alt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 22vw"
                          className="object-cover grayscale transition duration-700 hover:grayscale-0"
                        />
                      </Parallax>
                    </figure>
                  ) : null}

                  {square ? (
                    <figure className="relative aspect-square overflow-hidden border border-line bg-surface">
                      <Parallax
                        className="h-full w-full"
                        offset={10}
                        scaleFrom={1.18}
                        scaleTo={1.14}
                      >
                        <Image
                          src={asset(square.src)}
                          alt={square.alt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 22vw"
                          className="object-cover grayscale transition duration-700 hover:grayscale-0"
                        />
                      </Parallax>
                      <figcaption className="micro absolute right-3 bottom-3 border border-line bg-background px-2.5 py-1">
                        {quoteCopy.impactCaption}
                      </figcaption>
                    </figure>
                  ) : null}
                </div>
              </ScrollShift>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}

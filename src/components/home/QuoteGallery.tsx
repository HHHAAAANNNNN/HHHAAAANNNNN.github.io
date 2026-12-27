import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/layout/Marquee";
import { gallery, quote } from "@/content/story";
import { quoteCopy } from "@/content/home";
import { asset } from "@/lib/asset";

export default function QuoteGallery() {
  if (!quote.text && !gallery.length) return null;
  return (
    <section
      id="creativity"
      className="section scroll-mt-20 border-t border-line"
    >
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
        <Reveal className="mt-10" variant="clip" duration={1}>
          <blockquote className="max-w-[1050px]">
            <p className="text-[clamp(28px,4.4vw,52px)] leading-[0.98] font-semibold tracking-[-0.02em] text-balance text-white uppercase">
              &quot;{quote.text}&quot;
            </p>
            {quote.attribution ? (
              <footer className="mt-6 text-[16px] text-muted italic">
                {quote.attribution}
              </footer>
            ) : null}
          </blockquote>
          <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
            {quoteCopy.supportingParagraphs.map((paragraph) => (
              <p key={paragraph} className="body-copy">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
      {gallery.length ? (
        <div className="mt-10 border-y border-line py-4">
          <Marquee
            items={gallery}
            duration={gallery.length * 7}
            ariaLabel="Driven by Creativity gallery"
            renderItem={(item) => (
              <figure className="mr-4 w-[250px] shrink-0 overflow-hidden border border-line bg-surface sm:w-[340px]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={asset(item.src)}
                    alt={item.alt}
                    fill
                    sizes="340px"
                    className="object-cover transition duration-500 hover:scale-[1.025]"
                  />
                </div>
                <figcaption className="micro border-t border-line px-3 py-3 normal-case">
                  {item.caption}
                </figcaption>
              </figure>
            )}
          />
        </div>
      ) : null}
    </section>
  );
}

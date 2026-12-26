import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Parallax from "@/components/ui/Parallax";
import type { CaseBlock } from "@/types";
import ChatDemo from "./ChatDemo";
import { asset } from "@/lib/asset";
import { renderMarkdownBlock } from "@/lib/markdown";

type CaseBodyProps = {
  blocks: CaseBlock[];
};

export default function CaseBody({ blocks }: CaseBodyProps) {
  return (
    <div className="mt-12 grid gap-14 sm:mt-16 sm:gap-20">
      {blocks.map((block, index) => {
        if (block.type === "prose") {
          const isConclusion = block.heading === "CONCLUSION";
          return (
            <Reveal key={`${block.type}-${index}`}>
              <section
                aria-labelledby={`case-heading-${index}`}
                className="container-page"
              >
                <div className="mx-auto grid max-w-[880px] gap-5">
                  <div className="flex items-center gap-4 border-b border-line pb-4">
                    <span className="micro">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2
                      id={`case-heading-${index}`}
                      className={
                        isConclusion
                          ? "text-[clamp(30px,4.4vw,54px)] leading-[0.9] font-semibold tracking-[-0.03em] text-white uppercase"
                          : "text-[clamp(26px,3.4vw,40px)] leading-[0.95] font-semibold tracking-[-0.025em] text-white"
                      }
                    >
                      {block.heading}
                    </h2>
                  </div>
                  <div
                    className="body-copy md-content max-w-[68ch] text-[clamp(17px,1.6vw,20px)]"
                    dangerouslySetInnerHTML={{
                      __html: renderMarkdownBlock(block.text),
                    }}
                  />
                </div>
              </section>
            </Reveal>
          );
        }

        if (block.type === "demo") {
          return (
            <Reveal key={`${block.type}-${index}`}>
              <ChatDemo apiUrl={block.apiUrl} sheetUrl={block.sheetUrl || undefined} />
            </Reveal>
          );
        }

        if (!block.src) return null;

        const isSvg = block.src.toLowerCase().endsWith(".svg");

        return (
          <Reveal
            key={`${block.type}-${index}`}
            variant={isSvg ? "fade-up" : "scale"}
            duration={0.95}
          >
            <figure className="container-page">
              <div
                className={
                  isSvg
                    ? "relative aspect-[960/459] overflow-hidden border border-line bg-[#080808]"
                    : "relative aspect-[960/540] overflow-hidden border border-line bg-surface"
                }
              >
                {isSvg ? (
                  <Image
                    src={asset(block.src)}
                    alt={block.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1260px) 100vw, 1200px"
                    className="object-contain"
                  />
                ) : (
                  <Parallax
                    className="h-full w-full"
                    offset={16}
                    scaleFrom={1.2}
                    scaleTo={1.16}
                  >
                    <Image
                      src={asset(block.src)}
                      alt={block.alt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1260px) 100vw, 1200px"
                      className="object-cover"
                    />
                  </Parallax>
                )}
              </div>
              {block.caption ? (
                <figcaption className="micro mt-3 flex items-start gap-3 border-l border-white pl-3 text-muted normal-case">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          </Reveal>
        );
      })}
    </div>
  );
}

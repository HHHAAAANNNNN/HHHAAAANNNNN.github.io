import Reveal from "@/components/ui/Reveal";
import { workFeatureCopy } from "@/content/home";
import { renderRichTextBlock } from "@/lib/richtext";
import type { CaseStudyNarrative } from "@/types";

type NarrativeProps = {
  caseStudy: CaseStudyNarrative;
};

export default function CaseStudyNarrative({ caseStudy }: NarrativeProps) {
  const headings = workFeatureCopy.caseStudyHeadings;
  const blocks = [
    { key: "challenge", heading: headings.challenge, html: renderRichTextBlock(caseStudy.challenge) },
    { key: "solution", heading: headings.solution, html: renderRichTextBlock(caseStudy.solution) },
    { key: "impact", heading: headings.impact, html: renderRichTextBlock(caseStudy.impact) },
    {
      key: "lessonsLearned",
      heading: headings.lessonsLearned,
      html: renderRichTextBlock(caseStudy.lessonsLearned),
    },
  ].filter((block) => block.html !== "");

  const hasLists =
    caseStudy.responsibilities.length > 0 || caseStudy.technologies.length > 0;

  if (!blocks.length && !hasLists) return null;

  return (
    <div className="mt-12 grid gap-14 sm:mt-16 sm:gap-20">
      {blocks.map((block, index) => (
        <Reveal key={block.key}>
          <section
            aria-labelledby={`case-study-${block.key}`}
            className="container-page"
          >
            <div className="mx-auto grid max-w-[880px] gap-5">
              <div className="flex items-center gap-4 border-b border-line pb-4">
                <span className="micro normal-case">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2
                  id={`case-study-${block.key}`}
                  className="text-[clamp(26px,3.4vw,40px)] leading-[0.95] font-semibold tracking-[-0.025em] text-white"
                >
                  {block.heading}
                </h2>
              </div>
              <div
                className="body-copy md-content max-w-[68ch] text-[clamp(17px,1.6vw,20px)]"
                dangerouslySetInnerHTML={{ __html: block.html }}
              />
            </div>
          </section>
        </Reveal>
      ))}

      {hasLists ? (
        <Reveal>
          <section
            aria-label={headings.responsibilities}
            className="container-page"
          >
            <div className="mx-auto grid max-w-[880px] gap-6">
              {caseStudy.responsibilities.length ? (
                <div className="border-t border-line pt-5">
                  <h2 className="micro">{headings.responsibilities}</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {caseStudy.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="micro border border-line px-3 py-1.5 text-white normal-case"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {caseStudy.technologies.length ? (
                <div className="border-t border-line pt-5">
                  <h2 className="micro">{headings.technologies}</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {caseStudy.technologies.map((item) => (
                      <li
                        key={item}
                        className="micro border border-line px-3 py-1.5 text-white normal-case"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>
        </Reveal>
      ) : null}
    </div>
  );
}

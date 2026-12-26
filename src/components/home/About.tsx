import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
import AboutStage from "./AboutStage";
import { about } from "@/content/about";
import { aboutCopy } from "@/content/home";
import { renderMarkdownBlock } from "@/lib/markdown";

export default function About() {
  const statementHtml = renderMarkdownBlock(about.statement);
  const paragraphsHtml = about.paragraphs
    .map((paragraph) => renderMarkdownBlock(paragraph))
    .filter(Boolean);

  return (
    <section id="about" className="section scroll-mt-20 border-t border-line">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number={aboutCopy.number}
            label={aboutCopy.label}
            tagline={aboutCopy.tagline}
            title={
              <>
                {aboutCopy.kicker}
                <br />
                {aboutCopy.titleLine}
              </>
            }
          />
        </Reveal>

        <AboutStage
          statementHtml={statementHtml}
          paragraphsHtml={paragraphsHtml}
        />
      </div>
    </section>
  );
}

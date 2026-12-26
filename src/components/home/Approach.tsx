import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
import ApproachCarousel from "./ApproachCarousel";
import { approach } from "@/content/approach";
import { approachCopy } from "@/content/home";
import { renderMarkdownBlock } from "@/lib/markdown";

export default function Approach() {
  if (!approach.phases.length) return null;
  const introHtml = renderMarkdownBlock(approach.intro);

  return (
    <section id="approach" className="section scroll-mt-20">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number="01"
            label={approach.label}
            labelGitara="approach.label"
            tagline={approachCopy.tagline}
            title={
              <>
                {approachCopy.titleLines[0]}
                <br />
                {approachCopy.titleLines[1]}
              </>
            }
            descriptionHtml={introHtml}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <ApproachCarousel />
        </Reveal>
      </div>
    </section>
  );
}

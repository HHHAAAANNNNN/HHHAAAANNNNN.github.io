import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
import ApproachCarousel from "./ApproachCarousel";
import { approach } from "@/content/approach";
import { approachCopy } from "@/content/home";

export default function Approach() {
  if (!approach.phases.length) return null;

  return (
    <section id="approach" className="section scroll-mt-20">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number="01"
            label={approach.label}
            tagline={approachCopy.tagline}
            title={
              <>
                {approachCopy.titleLines[0]}
                <br />
                {approachCopy.titleLines[1]}
              </>
            }
            description={approach.intro}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <ApproachCarousel />
        </Reveal>
      </div>
    </section>
  );
}

import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
import AboutStage from "./AboutStage";
import { aboutCopy } from "@/content/home";

export default function About() {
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

        <AboutStage />
      </div>
    </section>
  );
}

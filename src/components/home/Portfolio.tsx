import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
import WorkCard from "@/components/work/WorkCard";
import { works } from "@/content/works";
import { portfolioCopy } from "@/content/home";

export default function Portfolio() {
  return (
    <section id="work" className="section scroll-mt-20">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number={portfolioCopy.number}
            label={portfolioCopy.label}
            tagline={portfolioCopy.tagline}
            title={
              <>
                {portfolioCopy.titleLines[0]}
                <br />
                {portfolioCopy.titleLines[1]}
              </>
            }
            description={portfolioCopy.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-x-4 gap-y-12 md:grid-cols-2">
          {works.map((work, index) => (
            <Reveal key={work.slug} delay={(index % 2) * 0.06}>
              <WorkCard
                work={work}
                index={String(index + 1).padStart(2, "0")}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

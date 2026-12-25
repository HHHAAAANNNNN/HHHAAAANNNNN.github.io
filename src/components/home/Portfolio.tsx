import Reveal from "@/components/ui/Reveal";
import ScrollShift from "@/components/ui/ScrollShift";
import SectionHeader from "@/components/layout/SectionHeader";
import WorkCard from "@/components/work/WorkCard";
import { works } from "@/content/works";
import { portfolioCopy } from "@/content/home";

export default function Portfolio() {
  if (!works.length) return null;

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

        <div className="mt-12 grid gap-x-5 gap-y-14 md:grid-cols-2">
          {works.map((work, index) => (
            <ScrollShift
              key={work.slug}
              className="md:will-change-transform"
              yFrom={index % 2 === 0 ? 14 : -14}
              yTo={index % 2 === 0 ? -14 : 14}
            >
              <Reveal
                variant="scale"
                duration={0.95}
                delay={(index % 2) * 0.1}
              >
                <WorkCard
                  work={work}
                  index={String(index + 1).padStart(2, "0")}
                />
              </Reveal>
            </ScrollShift>
          ))}
        </div>
      </div>
    </section>
  );
}

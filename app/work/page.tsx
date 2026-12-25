import type { Metadata } from "next";
import SectionHeader from "@/components/layout/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import WorkCard from "@/components/work/WorkCard";
import { works, workIndex } from "@/content/works";

export const metadata: Metadata = {
  title: "Work",
  description: workIndex.description,
};

export default function WorkIndexPage() {
  return (
    <section className="section">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number={workIndex.number}
            label={workIndex.label}
            tagline={workIndex.tagline}
            title={
              <>
                {workIndex.titleLines[0]}
                <br />
                {workIndex.titleLines[1]}
              </>
            }
            description={workIndex.description}
          />
        </Reveal>

        {works.length ? (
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
        ) : (
          <p className="body-copy mt-12">{workIndex.emptyLabel}</p>
        )}
      </div>
    </section>
  );
}

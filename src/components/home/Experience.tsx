import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
import { experience } from "@/content/experience";
import { experienceCopy } from "@/content/home";

export default function Experience() {
  return (
    <section
      id="experience"
      className="section scroll-mt-20 border-t border-line"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number={experienceCopy.number}
            label={experienceCopy.label}
            tagline={experienceCopy.tagline}
            title={
              <>
                {experienceCopy.titleLines[0]}
                <br />
                {experienceCopy.titleLines[1]}
              </>
            }
            description={experienceCopy.description}
          />
        </Reveal>

        <ol className="mt-10 border-t border-line">
          {experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.04}>
              <li className="group grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-2">
                  <p className="micro leading-relaxed text-white">
                    {item.start} — {item.end}
                  </p>
                  <p className="micro mt-1 normal-case">{item.period}</p>
                  {item.current ? (
                    <p className="micro mt-3 inline-flex items-center gap-2 border border-line px-2.5 py-1 text-white">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-pin"
                      />
                      {experienceCopy.currentLabel}
                    </p>
                  ) : null}
                </div>

                <div className="md:col-span-5">
                  <h3 className="text-[24px] leading-[1.1] font-semibold tracking-[-0.02em] text-white transition-transform duration-300 ease-out group-hover:translate-x-1">
                    {item.role}
                  </h3>
                  <p className="mt-2 text-[16px] text-white/75">
                    {item.company}
                  </p>
                </div>

                <p className="body-copy text-[16px] md:col-span-5">
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

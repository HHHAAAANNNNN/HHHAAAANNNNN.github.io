import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/layout/SectionHeader";
import { tools } from "@/content/services";
import { toolsCopy } from "@/content/home";

export default function Tools() {
  return (
    <section id="tools" className="section scroll-mt-20">
      <div className="container-page">
        <Reveal>
          <SectionHeader
            number={toolsCopy.number}
            label={toolsCopy.label}
            tagline={toolsCopy.tagline}
            title={
              <>
                {toolsCopy.titleLines[0]}
                <br />
                {toolsCopy.titleLines[1]}
              </>
            }
            description={toolsCopy.description}
          />
        </Reveal>

        <div className="mt-10 border-t border-line">
          {tools.map((tool, index) => (
            <Reveal key={tool.id} delay={index * 0.035}>
              <article className="group border-b border-line py-7">
                <div className="grid gap-2 md:grid-cols-12 md:items-baseline md:gap-6">
                  <span className="micro md:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[24px] leading-none font-semibold tracking-[-0.02em] text-white transition-transform duration-300 ease-out group-hover:translate-x-1 md:col-span-4">
                    {tool.name}
                  </h3>
                  <p className="micro text-white normal-case md:col-span-4">
                    {tool.category}
                  </p>
                  <p className="micro text-left tabular-nums text-white md:col-span-3 md:text-right">
                    {tool.proficiency}%
                  </p>
                </div>

                <div className="mt-5 grid gap-4 md:grid-cols-12 md:items-center md:gap-6">
                  <p className="body-copy text-[16px] md:col-span-5 md:col-start-2">
                    {tool.description}
                  </p>
                  <div
                    className="md:col-span-6"
                    role="progressbar"
                    aria-label={`${tool.name} ${toolsCopy.progressAriaSuffix}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={tool.proficiency}
                  >
                    <div className="h-[2px] w-full overflow-hidden bg-white/15">
                      <div
                        className="h-full bg-white transition-[width] duration-700 ease-out"
                        style={{ width: `${tool.proficiency}%` }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

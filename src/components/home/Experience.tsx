import Reveal from "@/components/ui/Reveal";
import { experience } from "@/content/experience";
import { experienceCopy } from "@/content/home";
import { renderMarkdownBlock } from "@/lib/markdown";

export default function Experience() {
  if (!experience.length) return null;

  return (
    <section
      id="experience"
      className="section scroll-mt-20 border-t border-line"
    >
      <div className="container-page">
        <Reveal>
          <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
            <p className="section-label flex items-center gap-3">
              <span className="text-white">{experienceCopy.number}</span>
              <span aria-hidden="true">{"//"}</span>
              <span>{experienceCopy.label}</span>
            </p>
            <p className="section-label text-right">{experienceCopy.tagline}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal variant="clip" duration={0.95}>
              <h2 className="text-[clamp(34px,4.1vw,58px)] leading-[0.88] font-semibold tracking-[-0.025em] text-white uppercase">
                {experienceCopy.titleLines[0]}
                <br />
                {experienceCopy.titleLines[1]}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="body-copy mt-6 max-w-[38ch] text-balance">
                {experienceCopy.description}
              </p>
            </Reveal>
          </div>

          <ol className="border-t border-line lg:col-span-7">
            {experience.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.04}>
                <li className="group grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-6">
                  <div className="md:col-span-4">
                    {item.start || item.end ? (
                      <p className="micro leading-relaxed text-white tabular-nums">
                        {[item.start, item.end].filter(Boolean).join(" - ")}
                      </p>
                    ) : null}
                    {item.period ? (
                      <p className="micro mt-1 normal-case tabular-nums">
                        {item.period}
                      </p>
                    ) : null}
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

                  <div className="md:col-span-8">
                    {item.role ? (
                      <h3 className="text-[24px] leading-[1.1] font-semibold tracking-[-0.02em] text-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                        {item.role}
                      </h3>
                    ) : null}
                    {item.company ? (
                      <p className="mt-1.5 text-[16px] text-white/75">
                        {item.company}
                      </p>
                    ) : null}
                    {item.description ? (
                      <div
                        className="body-copy md-content text-[16px]"
                        dangerouslySetInnerHTML={{
                          __html: renderMarkdownBlock(item.description),
                        }}
                      />
                    ) : null}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

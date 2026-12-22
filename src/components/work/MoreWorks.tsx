import Marquee from "@/components/layout/Marquee";
import WorkCard from "./WorkCard";
import { getNextWorks, workIndex } from "@/content/works";

type MoreWorksProps = {
  currentSlug: string;
};

export default function MoreWorks({ currentSlug }: MoreWorksProps) {
  const nextWorks = getNextWorks(currentSlug, 2);
  const words = [...workIndex.moreWorksItems, ...workIndex.moreWorksItems];

  return (
    <section
      aria-label={workIndex.moreWorksLabel}
      className="section border-t border-line"
    >
      <div className="overflow-hidden border-y border-line py-5">
        <Marquee
          items={words}
          duration={24}
          renderItem={(word, index) => (
            <span
              className={[
                "mr-10 text-[clamp(44px,7.4vw,104px)] leading-[0.82] font-semibold tracking-[-0.035em] whitespace-nowrap uppercase",
                index % 2 === 0
                  ? "text-white"
                  : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.38)]",
              ].join(" ")}
            >
              {word}
              <span
                aria-hidden="true"
                className="ml-10 inline-block align-middle text-white [-webkit-text-stroke:0]"
              >
                ✳
              </span>
            </span>
          )}
        />
      </div>

      <div className="container-page mt-10">
        <div className="grid gap-x-4 gap-y-12 md:grid-cols-2">
          {nextWorks.map((work, index) => (
            <WorkCard
              key={work.slug}
              work={work}
              index={String(index + 1).padStart(2, "0")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

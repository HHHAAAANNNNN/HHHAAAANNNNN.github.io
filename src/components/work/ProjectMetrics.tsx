import Reveal from "@/components/ui/Reveal";
import { workFeatureCopy } from "@/content/home";
import type { ProjectMetric } from "@/types";

export default function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  if (!metrics.length) return null;

  return (
    <section
      aria-label={workFeatureCopy.metricsLabel}
      className="container-page mt-12 sm:mt-16"
    >
      <Reveal>
        <div className="mx-auto max-w-[880px] border-t border-line pt-6">
          <p className="micro">{workFeatureCopy.metricsLabel}</p>
          <dl className="mt-5 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((metric, index) => (
              <div
                key={`${metric.label}-${index}`}
                className="flex min-w-0 flex-col gap-2 bg-background p-5"
              >
                <dd className="text-[clamp(28px,3.4vw,42px)] leading-[0.95] font-semibold tracking-[-0.03em] text-white tabular-nums">
                  {metric.value}
                  {metric.unit ? (
                    <span className="ml-1 text-[0.42em] font-medium tracking-[0.04em] text-muted uppercase">
                      {metric.unit}
                    </span>
                  ) : null}
                </dd>
                <dt className="micro normal-case">{metric.label}</dt>
                {metric.description ? (
                  <dd className="body-copy text-[13.5px] leading-snug">
                    {metric.description}
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}

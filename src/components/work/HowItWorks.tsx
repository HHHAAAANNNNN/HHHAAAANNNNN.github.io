import Reveal from "@/components/ui/Reveal";

export default function HowItWorks({ steps }: { steps: string[] }) {
  if (!steps.length) return null;
  return (
    <Reveal>
      <section
        aria-labelledby="how-it-works-heading"
        className="container-page mt-14 sm:mt-20"
      >
        <div className="mx-auto max-w-[1100px]">
          <h2
            id="how-it-works-heading"
            className="border-b border-line pb-4 text-[clamp(30px,4.4vw,48px)] font-semibold tracking-[-0.025em] text-white"
          >
            How It Works
          </h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr">
            {steps.map((step, index) => (
              <li
                key={index}
                className="relative flex min-h-[158px] flex-col gap-4 border border-line bg-surface p-5"
              >
                <span className="font-mono text-sm text-[#22c55e]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[17px] leading-snug font-medium text-white">
                  {step}
                </p>
                {index < steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-[-10px] top-1/2 z-10 hidden -translate-y-1/2 bg-surface text-lg text-[#22c55e] lg:inline"
                  >
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Reveal>
  );
}

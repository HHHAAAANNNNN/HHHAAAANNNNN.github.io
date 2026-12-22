import { ArrowDown, CheckCircle, Globe, MapPin } from "iconoir-react";
import HeroParallax from "@/components/motion/HeroParallax";
import Wordmark from "@/components/ui/Wordmark";
import { site } from "@/content/site";
import { hero } from "@/content/home";

const meta = [
  {
    icon: MapPin,
    iconClass: "text-pin",
    label: hero.metaLabels.location,
    value: site.location,
  },
  {
    icon: Globe,
    iconClass: "text-white",
    label: hero.metaLabels.availability,
    value: site.availability,
  },
  {
    icon: CheckCircle,
    iconClass: "text-verified",
    label: hero.metaLabels.role,
    value: site.role,
  },
] as const;

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-6 sm:pt-10">
      <div className="container-page">
        <div className="micro flex items-center justify-between gap-4 border-b border-line pb-4">
          <span>{hero.microLeft}</span>
          <span className="hidden sm:inline">{hero.microCenter}</span>
          <span>{hero.microRight}</span>
        </div>

        <div className="pt-9 pb-2 sm:pt-14">
          <h1 aria-label={site.shortName} className="text-white">
            <HeroParallax>
              <Wordmark />
            </HeroParallax>
          </h1>
        </div>

        <div className="grid gap-8 border-t border-line pt-7 sm:pt-9 lg:grid-cols-12 lg:items-end">
          <p className="text-[clamp(26px,3.6vw,46px)] leading-[1.05] font-semibold tracking-[-0.025em] text-white lg:col-span-7">
            {site.tagline}
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a href="#work" className="btn-pill btn-pill--solid">
              {hero.workCta}
              <ArrowDown width={16} height={16} aria-hidden="true" />
            </a>
            <a href={site.nav.contactHref} className="btn-pill">
              {hero.contactCta}
            </a>
          </div>
        </div>

        <div className="mt-10 grid border-y border-line sm:grid-cols-3">
          {meta.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={[
                  "flex items-start gap-4 py-6",
                  index > 0 ? "border-t border-line sm:border-t-0" : "",
                  index === 0
                    ? "sm:pr-6"
                    : "sm:border-l sm:border-line sm:px-6",
                  index === 2 ? "sm:pr-0" : "",
                ].join(" ")}
              >
                <Icon
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 ${item.iconClass}`}
                />
                <div>
                  <p className="text-[14px] font-semibold tracking-[0.04em] text-white uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[15px] leading-snug text-muted">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="micro flex items-center justify-between gap-4 py-5">
          <span>{hero.scrollLeft}</span>
          <span>{hero.scrollRight}</span>
        </div>
      </div>
    </section>
  );
}

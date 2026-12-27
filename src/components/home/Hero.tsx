import Link from "next/link";
import { ArrowDown, CheckCircle, Globe, MapPin } from "iconoir-react";
import Wordmark from "@/components/ui/Wordmark";
import HeroMotion from "./HeroMotion";
import { site } from "@/content/site";
import { hero } from "@/content/home";

const meta = [
  {
    icon: MapPin,
    iconClass: "text-pin",
    label: hero.metaLabels.location,
    value: site.location,
    gitara: "site.location",
  },
  {
    icon: Globe,
    iconClass: "text-white",
    label: hero.metaLabels.availability,
    value: site.availabilityLabel,
    gitara: "site.availability",
  },
  {
    icon: CheckCircle,
    iconClass: "text-verified",
    label: hero.metaLabels.role,
    value: site.role,
    gitara: "site.role",
  },
] as const;

export default function Hero() {
  return (
    <HeroMotion
      wordmark={
        <div className="pt-2 pb-3 sm:pt-4 sm:pb-4">
          <h1 aria-label={site.shortName} className="text-white">
            <Wordmark className="mx-auto max-h-[clamp(110px,31svh,290px)] w-full" />
          </h1>
        </div>
      }
      taglineRow={
        <div className="grid gap-5 border-t border-line pt-5 sm:pt-6 lg:grid-cols-12 lg:items-end">
          <p
            data-gitara="site.tagline"
            className="text-[clamp(11px,3.9vw,30px)] leading-[1.05] font-semibold tracking-[-0.025em] whitespace-nowrap text-white lg:col-span-8 lg:text-[clamp(18px,2.05vw,28px)]"
          >
            {site.tagline}
          </p>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a href="#work" className="btn-pill btn-pill--solid">
              {hero.workCta}
              <ArrowDown width={16} height={16} aria-hidden="true" />
            </a>
            <Link href={site.nav.contactHref} className="btn-pill">
              {hero.contactCta}
            </Link>
          </div>
        </div>
      }
      metaGrid={
        <div className="mt-5 grid border-y border-line sm:mt-7 sm:grid-cols-3">
          {meta.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={[
                  "flex items-start gap-3.5 py-4 sm:py-5",
                  index > 0 ? "border-t border-line sm:border-t-0" : "",
                  index === 0
                    ? "sm:pr-6"
                    : "sm:border-l sm:border-line sm:px-6",
                  index === 2 ? "sm:pr-0" : "",
                ].join(" ")}
              >
                <Icon
                  width={22}
                  height={22}
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 ${item.iconClass}`}
                />
                <div>
                  <p className="text-[13px] font-semibold tracking-[0.04em] text-white uppercase">
                    {item.label}
                  </p>
                  <p
                    data-gitara={item.gitara}
                    className="mt-1 text-[14px] leading-snug text-muted"
                  >
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      }
      scrollHint={
        <div className="micro flex items-center justify-between gap-4 py-3.5 sm:py-4">
          <span>{hero.microLeft}</span>
          <span className="hidden sm:inline">{hero.microCenter}</span>
          <span>{hero.scrollLeft} ↓</span>
        </div>
      }
    />
  );
}

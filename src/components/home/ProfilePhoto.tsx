import Image from "next/image";
import { ArrowDownRight } from "iconoir-react";
import Reveal from "@/components/ui/Reveal";
import { about } from "@/content/about";
import { experience } from "@/content/experience";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { renderMarkdownBlock } from "@/lib/markdown";

export default function ProfilePhoto() {
  if (!site.profileImage) return null;

  const current = experience.find((entry) => entry.current);
  const role = current?.role || site.role || site.name;
  const description = current?.description || about.statement;

  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="container-page scroll-mt-24 pt-10 sm:pt-16"
    >
      <Reveal variant="scale">
        <div className="mx-auto grid max-w-[1080px] overflow-hidden border border-line bg-surface md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="relative aspect-[700/1045] w-full overflow-hidden bg-background">
            <Image
              src={asset(site.profileImage)}
              alt={site.name}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1200px) 40vw, 432px"
              className="object-cover object-top"
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-7 border-t border-line p-7 sm:p-10 md:border-t-0 md:border-l lg:gap-9 lg:p-14">
            {current?.company ? (
              <div className="flex items-center gap-2.5 border-b border-line pb-4">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
                />
                <p className="micro leading-relaxed text-white/75">
                  Currently at {current.company}
                </p>
              </div>
            ) : null}

            <div>
              <h2
                id="profile-heading"
                className="max-w-[15ch] text-[clamp(34px,4.8vw,68px)] leading-[0.9] font-semibold tracking-[-0.04em] text-balance break-words text-white uppercase"
              >
                {role}
              </h2>
              <span
                aria-hidden="true"
                className="mt-6 block h-[3px] w-11 bg-[#22C55E]"
              />
              {description ? (
                <div
                  className="body-copy md-content mt-6 max-w-[46ch]"
                  dangerouslySetInnerHTML={{
                    __html: renderMarkdownBlock(description),
                  }}
                />
              ) : null}
            </div>

            {experience.length ? (
              <a href="#experience" className="btn-pill self-start">
                View Experience
                <ArrowDownRight width={16} height={16} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

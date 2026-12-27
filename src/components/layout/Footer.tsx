import { ArrowUp } from "iconoir-react";
import { site } from "@/content/site";
import Wordmark from "@/components/ui/Wordmark";
import Parallax from "@/components/ui/Parallax";

export default function Footer() {
  return (
    <footer className="canvas-curtain relative z-10 overflow-x-clip border-t border-line">
      <div className="container-page pt-16 pb-8 sm:pt-20">
        <Parallax
          className="px-0.5 text-white"
          offset={22}
          scaleFrom={1}
          scaleTo={1}
          clip={false}
        >
          <Wordmark label={site.footer.wordmarkLabel} />
        </Parallax>

        <div className="mt-6 flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          {site.githubUrl ? (
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="section-label link-underline w-fit text-muted hover:text-white"
            >
              {site.copyright}
            </a>
          ) : (
            <span className="section-label w-fit text-muted">
              {site.copyright}
            </span>
          )}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="section-label hidden sm:inline">
              {site.footer.note}
            </span>
            <a href="#top" className="link-arrow link-arrow--up text-[12px]">
              {site.footer.backToTop}
              <ArrowUp width={16} height={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        {site.inspirationUrl ? (
          <p className="mt-5 border-t border-line pt-4 text-[12px] text-muted">
            UI/UX inspired by{" "}
            <a
              href={site.inspirationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-white"
            >
              Haikal Asad
            </a>
            .
          </p>
        ) : null}
      </div>
    </footer>
  );
}

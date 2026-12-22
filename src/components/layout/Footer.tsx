import { ArrowUp } from "iconoir-react";
import { site } from "@/content/site";
import Wordmark from "@/components/ui/Wordmark";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-background">
      <div className="container-page pt-16 pb-8 sm:pt-20">
        <div className="overflow-hidden px-0.5 text-white">
          <Wordmark label={site.footer.wordmarkLabel} />
        </div>

        <div className="mt-6 flex flex-col gap-5 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={site.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="section-label text-muted transition-colors duration-200 hover:text-white"
          >
            {site.copyright}
          </a>

          <div className="flex items-center gap-5">
            <span className="section-label hidden sm:inline">
              {site.footer.note}
            </span>
            <a href="#top" className="link-arrow text-[12px]">
              {site.footer.backToTop}
              <ArrowUp width={16} height={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

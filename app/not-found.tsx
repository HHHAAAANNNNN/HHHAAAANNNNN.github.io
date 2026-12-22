import Link from "next/link";
import { ArrowRight } from "iconoir-react";
import { site } from "@/content/site";
import { workIndex } from "@/content/works";

export default function NotFound() {
  return (
    <section className="section relative overflow-hidden">
      <div className="container-page">
        <div className="micro flex items-center justify-between gap-4 border-b border-line pb-4">
          <span>{site.notFound.eyebrow}</span>
          <span>{site.productName}</span>
        </div>

        <p
          aria-hidden="true"
          className="mt-10 text-[clamp(120px,30vw,380px)] leading-[0.78] font-semibold tracking-[-0.06em] text-white select-none"
        >
          404
        </p>

        <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(44px,7vw,92px)] leading-[0.86] font-semibold tracking-[-0.035em] text-white uppercase">
              {site.notFound.title}
            </h1>
            <p className="body-copy mt-5">{site.notFound.description}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link href="/" className="btn-pill btn-pill--solid">
              {site.notFound.homeCta}
              <ArrowRight width={16} height={16} aria-hidden="true" />
            </Link>
            <Link href="/work" className="btn-pill">
              {site.notFound.workCta}
            </Link>
          </div>
        </div>

        <p className="micro mt-10 border-t border-line pt-5">
          {workIndex.coverCaption}
        </p>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CTA from "@/components/home/CTA";
import CaseBody from "@/components/work/CaseBody";
import CaseStudyHeader from "@/components/work/CaseStudyHeader";
import MetaRow from "@/components/work/MetaRow";
import MoreWorks from "@/components/work/MoreWorks";
import { getWorkBySlug, works, workIndex } from "@/content/works";
import { asset } from "@/lib/asset";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    return { title: workIndex.notFoundTitle };
  }

  return {
    title: work.title,
    description: work.summary,
    openGraph: {
      type: "article",
      title: work.title,
      description: work.summary,
      images: [{ url: asset(work.cover), alt: work.coverAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: work.title,
      description: work.summary,
      images: [asset(work.cover)],
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  return (
    <>
      <article className="pb-4">
        <CaseStudyHeader work={work} />
        <MetaRow work={work} />
        <CaseBody blocks={work.body} />

        <div className="container-page mt-12 sm:mt-16">
          <div className="mx-auto flex max-w-[880px] flex-wrap items-center gap-2 border-t border-line pt-5">
            <span className="micro mr-1">{workIndex.tagsLabel} /</span>
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="micro border border-line px-3 py-1.5 text-white normal-case"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      <MoreWorks currentSlug={work.slug} />
      <CTA />
    </>
  );
}

import { workIndex } from "@/content/works";
import type { Work } from "@/types";

export default function MetaRow({ work }: { work: Work }) {
  const items = [
    { label: workIndex.metaLabels.year, value: work.year },
    { label: workIndex.metaLabels.client, value: work.client },
    { label: workIndex.metaLabels.category, value: work.category },
    { label: workIndex.metaLabels.duration, value: work.duration },
  ].filter((item) => item.value !== "");

  if (!items.length) return null;

  return (
    <section aria-label={workIndex.metaAriaLabel} className="mt-10 sm:mt-14">
      <div className="container-page">
        <dl className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="border-r border-b border-line px-5 py-6 sm:px-6"
            >
              <dt className="micro">{item.label}</dt>
              <dd className="mt-2 text-[18px] leading-snug font-medium text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

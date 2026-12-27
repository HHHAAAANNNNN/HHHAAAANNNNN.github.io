import Image from "next/image";
import Marquee from "@/components/layout/Marquee";
import { certificates } from "@/content/certificates";
import { asset } from "@/lib/asset";

export default function ImageMarquee() {
  const items = certificates.filter((certificate) => certificate.image);
  if (!items.length) return null;
  const midpoint = Math.ceil(items.length / 2);
  const rows =
    items.length > 8
      ? [items.slice(0, midpoint), items.slice(midpoint)]
      : [items];
  return (
    <section
      aria-label="Certificates"
      className="relative overflow-hidden border-y border-line py-4"
    >
      <h2 className="container-page micro pb-4">Certificates</h2>
      <div className="grid gap-4">
        {rows.map((row, index) => (
          <Marquee
            key={index}
            items={row}
            duration={row.length * 5}
            reverse={index === 1}
            renderItem={(item) => (
              <figure className="mr-4 w-[250px] shrink-0 overflow-hidden border border-line bg-surface sm:w-[340px]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={asset(item.image)}
                    alt={item.title}
                    fill
                    sizes="340px"
                    className="object-contain"
                  />
                </div>
                <figcaption className="micro flex min-h-[48px] items-center justify-between gap-3 border-t border-line px-3 py-2.5 normal-case">
                  <span>{item.title}</span>
                  <span className="shrink-0">{item.year}</span>
                </figcaption>
              </figure>
            )}
          />
        ))}
      </div>
    </section>
  );
}

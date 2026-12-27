import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";

export default function ProfilePhoto() {
  if (!site.profileImage) return null;
  return (
    <section
      aria-label="Profile image"
      className="container-page pt-10 sm:pt-16"
    >
      <Reveal variant="scale">
        <figure className="mx-auto max-w-[760px] border border-line bg-surface">
          <div className="relative aspect-[2/3] max-h-[76svh]">
            <Image
              src={asset(site.profileImage)}
              alt={site.name}
              fill
              sizes="(max-width: 760px) 100vw, 760px"
              className="object-contain"
            />
          </div>
        </figure>
      </Reveal>
    </section>
  );
}

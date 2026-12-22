import Marquee from "@/components/layout/Marquee";
import { clients } from "@/content/approach";
import { clientsCopy } from "@/content/home";
import type { Client } from "@/types";

function ClientTile({ client }: { client: Client }) {
  return (
    <div className="flex min-w-[230px] shrink-0 flex-col justify-between gap-10 border-r border-line bg-surface px-7 py-7 sm:min-w-[320px] sm:px-9 sm:py-9">
      <span className="micro">{client.sector}</span>
      <span className="text-[clamp(28px,3.2vw,36px)] leading-none font-semibold tracking-[-0.02em] text-white uppercase">
        {client.name}
      </span>
    </div>
  );
}

export default function ClientMarquee() {
  return (
    <section
      aria-label={clientsCopy.ariaLabel}
      className="relative border-y border-l border-line bg-background"
    >
      <Marquee
        items={clients}
        duration={26}
        renderItem={(client) => <ClientTile client={client} />}
      />
    </section>
  );
}

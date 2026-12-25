import Marquee from "@/components/layout/Marquee";
import ScrollShift from "@/components/ui/ScrollShift";
import { clients } from "@/content/clients";
import { clientsCopy } from "@/content/home";
import type { Client } from "@/types";

function ClientTile({ client }: { client: Client }) {
  return (
    <div className="flex min-w-[230px] shrink-0 flex-col justify-between gap-10 border-r border-line bg-surface px-7 py-7 sm:min-w-[320px] sm:px-9 sm:py-9">
      <span className="micro">{client.sector}</span>
      <span className="text-[clamp(28px,3.2vw,36px)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-white uppercase">
        {client.name}
      </span>
    </div>
  );
}

export default function ClientMarquee() {
  if (!clients.length) return null;

  return (
    <section
      aria-label={clientsCopy.ariaLabel}
      className="relative overflow-hidden border-y border-line bg-background"
    >
      <ScrollShift xFrom={24} xTo={-24} className="-mx-12 w-[calc(100%+6rem)]">
        <Marquee
          items={clients}
          duration={26}
          renderItem={(client) => <ClientTile client={client} />}
        />
      </ScrollShift>
    </section>
  );
}

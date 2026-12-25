import { ArrowUpRight } from "iconoir-react";
import BrandIcon from "@/components/ui/BrandIcon";
import { contact } from "@/content/contact";
import { socials } from "@/content/site";
import { cn } from "@/lib/cn";

export default function ContactInfoGrid() {
  if (!contact.info.length) return null;

  return (
    <dl className="grid grid-cols-1 border-t border-l border-line bg-surface sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {contact.info.map((item) => {
        const isFullWidth =
          "type" in item || item.label.toLowerCase() === "email";

        return (
          <div
            key={item.label}
            className={cn(
              "flex min-w-0 flex-col overflow-hidden border-r border-b border-line p-5 sm:p-6",
              isFullWidth ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : "",
            )}
          >
            <dt className="micro">{item.label}</dt>
            <dd className="mt-4 min-w-0">
              {"type" in item ? (
                <ul className="divide-y divide-line">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex w-full min-w-0 items-center gap-3.5 py-3.5 text-white first:pt-1 last:pb-1"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-line transition-colors duration-250 group-hover:border-white group-hover:bg-white group-hover:text-black">
                          <BrandIcon name={social.icon} className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] leading-tight font-medium whitespace-nowrap">
                            <span className="link-underline">{social.label}</span>
                          </span>
                          <span className="mt-1 block truncate text-[12px] leading-tight text-dim">
                            {social.handle}
                          </span>
                        </span>
                        <ArrowUpRight
                          width={16}
                          height={16}
                          aria-hidden="true"
                          className="shrink-0 text-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : item.href ? (
                <a
                  href={item.href}
                  {...(item.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex w-full min-w-0 items-center justify-between gap-3 text-[15px] leading-snug font-medium text-white"
                >
                  <span className="grid min-w-0 gap-1">
                    {item.lines.map((line) => (
                      <span
                        key={line}
                        className={cn(
                          "link-underline w-fit max-w-full",
                          item.label.toLowerCase() === "email"
                            ? "text-[clamp(12px,3.7vw,15px)] whitespace-nowrap"
                            : "[overflow-wrap:anywhere]",
                        )}
                      >
                        {line}
                      </span>
                    ))}
                  </span>
                  <ArrowUpRight
                    width={16}
                    height={16}
                    aria-hidden="true"
                    className="shrink-0 text-dim transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  />
                </a>
              ) : (
                <span className="grid gap-1 text-[15px] leading-snug font-medium text-white">
                  {item.lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

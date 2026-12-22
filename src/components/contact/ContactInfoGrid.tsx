import { ArrowUpRight } from "iconoir-react";
import BrandIcon from "@/components/ui/BrandIcon";
import { contact } from "@/content/contact";
import { socials } from "@/content/site";

export default function ContactInfoGrid() {
  return (
    <dl className="grid grid-cols-1 border-t border-l border-line sm:grid-cols-2">
      {contact.info.map((item) => (
        <div
          key={item.label}
          className="flex flex-col border-r border-b border-line p-6 sm:p-7"
        >
          <dt className="micro">{item.label}</dt>
          <dd className="mt-5">
            {"type" in item ? (
              <ul className="grid gap-3">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-[16px] font-medium text-white"
                    >
                      <span className="flex h-8 w-8 items-center justify-center border border-line transition-colors duration-200 group-hover:bg-white group-hover:text-black">
                        <BrandIcon name={social.icon} className="h-4 w-4" />
                      </span>
                      <span className="link-underline">
                        {social.label}
                        <span className="ml-2 text-[13px] font-normal text-dim">
                          {social.handle}
                        </span>
                      </span>
                      <ArrowUpRight
                        width={15}
                        height={15}
                        aria-hidden="true"
                        className="text-dim transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : item.href ? (
              <a
                href={item.href}
                className="grid gap-1 text-[18px] leading-snug font-medium text-white"
              >
                {item.lines.map((line) => (
                  <span key={line} className="link-underline w-fit break-all">
                    {line}
                  </span>
                ))}
              </a>
            ) : (
              <span className="grid gap-1 text-[18px] leading-snug font-medium text-white">
                {item.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

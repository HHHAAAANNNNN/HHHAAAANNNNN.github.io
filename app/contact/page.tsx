import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfoGrid from "@/components/contact/ContactInfoGrid";
import Reveal from "@/components/ui/Reveal";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: contact.metaTitle,
  description: contact.metaDescription,
};

export default function ContactPage() {
  return (
    <>
      <section className="section pb-14 sm:pb-20">
        <div className="container-page">
          <div className="micro flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <span>{contact.eyebrow} / {site.productName}</span>
            <span className="hidden sm:inline">{site.availability}</span>
            <span>{site.location}</span>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-[clamp(56px,10vw,124px)] leading-[0.84] font-semibold tracking-[-0.04em] text-white uppercase">
                {contact.title}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="body-copy">{contact.intro}</p>
            </div>
          </div>

          <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <ContactForm />
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.08}>
              <ContactInfoGrid />

              <div className="mt-8 grid gap-2 border border-line bg-surface p-6 sm:p-7">
                <p className="micro">{contact.sideMeta.locationLabel}</p>
                <p className="text-[18px] leading-snug font-medium text-white">
                  {contact.sideMeta.locationValue}
                </p>
                <p className="body-copy mt-2 text-[15px]">{contact.socialsNote}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

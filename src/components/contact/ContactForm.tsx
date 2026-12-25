"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle, WarningTriangle } from "iconoir-react";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

type Status = "idle" | "ready" | "error";

const inputClasses =
  "w-full rounded-[10px] border border-line bg-surface px-4 py-3.5 text-[16px] leading-snug text-white transition-colors duration-200 placeholder:text-dim focus:border-white focus:outline-none";

function buildComposeUrl(name: string, email: string, message: string): string {
  const subject = `${contact.mailto.subjectPrefix} — ${name}`;
  const body = [
    contact.mailto.bodyIntro,
    "",
    `${contact.fields.name}: ${name}`,
    `${contact.fields.email}: ${email}`,
    "",
    `${contact.fields.message}:`,
    message,
  ].join("\n");

  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: site.email,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function buildMailto(name: string, email: string, message: string): string {
  const subject = `${contact.mailto.subjectPrefix} — ${name}`;
  const body = [
    contact.mailto.bodyIntro,
    "",
    `${contact.fields.name}: ${name}`,
    `${contact.fields.email}: ${email}`,
    "",
    `${contact.fields.message}:`,
    message,
  ].join("\n");

  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [draftHref, setDraftHref] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: bots that fill every field are silently ignored.
    if (typeof data.get("_gotcha") === "string" && data.get("_gotcha")) {
      setDraftHref("");
      setStatus("ready");
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!site.email) {
      setDraftHref("");
      setStatus("error");
      return;
    }

    try {
      const href = buildComposeUrl(name, email, message);
      setDraftHref(href);
      setMailtoHref(buildMailto(name, email, message));
      setStatus("ready");
      window.open(href, "_blank", "noopener,noreferrer");
    } catch {
      setDraftHref("");
      setStatus("error");
    }
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="border border-line bg-surface p-6 sm:p-8 lg:p-10"
        aria-describedby="contact-form-note"
      >
        <p id="contact-form-note" className="body-copy text-[15px]">
          {contact.formNote}
        </p>

        <div className="mt-7 grid gap-5">
          <div className="grid gap-2">
            <label
              htmlFor="contact-name"
              className="text-[12px] font-medium tracking-[0.08em] text-white uppercase"
            >
              {contact.fields.name}
              <span aria-hidden="true" className="ml-1 text-pin">
                {contact.fields.requiredMark}
              </span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder={contact.fields.namePlaceholder}
              className={inputClasses}
            />
          </div>

          <div className="grid gap-2">
            <label
              htmlFor="contact-email"
              className="text-[12px] font-medium tracking-[0.08em] text-white uppercase"
            >
              {contact.fields.email}
              <span aria-hidden="true" className="ml-1 text-pin">
                {contact.fields.requiredMark}
              </span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              placeholder={contact.fields.emailPlaceholder}
              className={inputClasses}
            />
          </div>

          <div className="grid gap-2">
            <label
              htmlFor="contact-message"
              className="text-[12px] font-medium tracking-[0.08em] text-white uppercase"
            >
              {contact.fields.message}
              <span aria-hidden="true" className="ml-1 text-pin">
                {contact.fields.requiredMark}
              </span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={6}
              placeholder={contact.fields.messagePlaceholder}
              className={`${inputClasses} min-h-[160px] resize-y`}
            />
          </div>

          {/* Honeypot field for spam bots */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-gotcha">{contact.honeypotLabel}</label>
            <input
              id="contact-gotcha"
              name="_gotcha"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="micro max-w-[28ch] normal-case">
            {contact.sideMeta.responseTime}
          </p>
          <button type="submit" className="btn-pill btn-pill--solid">
            {contact.fields.submit}
            <ArrowUpRight width={16} height={16} aria-hidden="true" />
          </button>
        </div>
      </form>

      {status === "ready" ? (
        <div
          role="status"
          className="mt-4 flex flex-col items-start gap-4 border border-line bg-surface p-6 sm:p-7"
        >
          <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-dim uppercase">
            <CheckCircle
              width={16}
              height={16}
              aria-hidden="true"
              className="text-pin"
            />
            {contact.eyebrow} / {contact.fields.sent}
          </p>
          <p className="max-w-[54ch] text-[16px] leading-relaxed text-white">
            {contact.success}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={draftHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill--compact"
            >
              {contact.mailto.openDraftAgain}
              <ArrowUpRight width={15} height={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="link-arrow text-[12px]"
            >
              {contact.mailto.sendAnother}
            </button>
            <a href={mailtoHref} className="link-arrow text-[12px]">
              {contact.mailto.useMailApp}
            </a>
          </div>
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="micro link-underline [overflow-wrap:anywhere] text-white normal-case"
            >
              {site.email}
            </a>
          ) : null}
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          className="mt-4 flex flex-col items-start gap-3 border border-line border-l-2 border-l-pin bg-surface p-6 sm:p-7"
        >
          <p className="flex items-center gap-2 text-[12px] font-medium tracking-[0.08em] text-white uppercase">
            <WarningTriangle width={16} height={16} aria-hidden="true" />
            {contact.eyebrow}
          </p>
          <p className="max-w-[54ch] text-[16px] leading-relaxed text-white">
            {contact.error}
          </p>
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="link-arrow text-[12px]"
            >
              {site.email}
              <ArrowUpRight width={15} height={15} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

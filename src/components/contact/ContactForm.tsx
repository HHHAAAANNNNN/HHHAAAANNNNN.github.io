"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle } from "iconoir-react";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-[10px] border border-line bg-surface px-4 py-3.5 text-[16px] leading-snug text-white transition-colors duration-200 placeholder:text-dim focus:border-white focus:outline-none disabled:opacity-60";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: bots that fill every field are silently accepted.
    if (typeof data.get("_gotcha") === "string" && data.get("_gotcha")) {
      form.reset();
      setStatus("success");
      return;
    }

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID?.trim();
    if (!formId) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      if (!response.ok) {
        throw new Error(`Formspree responded with ${response.status}`);
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-[320px] flex-col items-start justify-center gap-5 border border-line bg-surface p-8 sm:p-10"
      >
        <CheckCircle
          width={36}
          height={36}
          aria-hidden="true"
          className="text-pin"
        />
        <p className="text-[12px] font-medium tracking-[0.08em] text-dim uppercase">
          {contact.eyebrow} / {contact.fields.sent}
        </p>
        <p className="max-w-[34ch] text-[clamp(22px,2.6vw,30px)] leading-[1.15] font-semibold text-white">
          {contact.success}
        </p>
        <a href={`mailto:${site.email}`} className="link-arrow text-[12px]">
          {site.email}
          <ArrowUpRight width={16} height={16} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate={false}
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
            disabled={status === "submitting"}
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
            disabled={status === "submitting"}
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
            disabled={status === "submitting"}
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

      {status === "error" ? (
        <p
          role="alert"
          className="mt-6 border border-line border-l-2 border-l-pin px-4 py-3 text-[15px] leading-snug text-white"
        >
          {contact.error}
        </p>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="micro max-w-[28ch] normal-case">{contact.sideMeta.responseTime}</p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-pill btn-pill--solid"
        >
          {status === "submitting"
            ? contact.fields.sending
            : contact.fields.submit}
          {status === "submitting" ? null : (
            <ArrowUpRight width={16} height={16} aria-hidden="true" />
          )}
        </button>
      </div>
    </form>
  );
}

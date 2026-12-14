"use client";

import type { FormEvent } from "react";
import ActionButton from "../ui/action-button";
import SectionTitle from "../ui/section-title";
import { schoolContact } from "../../lib/contact";

const fieldClassName =
  "mt-3 block w-full border border-[#231f20]/20 bg-white px-4 py-3 text-base text-[#231f20] placeholder:text-[#52605b]/70 focus:border-[#267764]";

export default function ContactFormSection() {
  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "General enquiry");
    const message = String(data.get("message") ?? "").trim();

    if (!name || !message) {
      const field = event.currentTarget.elements.namedItem(!name ? "name" : "message");
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity("Please enter more than spaces.");
        field.reportValidity();
      }
      return;
    }

    const subject = encodeURIComponent(`${topic} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${schoolContact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section aria-labelledby="contact-form-title" className="grid gap-10 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-20">
      <div>
        <SectionTitle id="contact-form-title">Tell us how we can help</SectionTitle>
        <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
        <p id="contact-form-help" className="mt-6 max-w-md text-lg leading-relaxed text-[#52605b]">
          Share your question below. This form opens a draft in your email app
          for you to review and send to our school.
        </p>
      </div>
      <form onSubmit={openEmailDraft} aria-describedby="contact-form-help" className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="font-semibold">Full name (required)</label>
          <input id="contact-name" name="name" autoComplete="name" required maxLength={100} className={fieldClassName} onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </div>
        <div>
          <label htmlFor="contact-email" className="font-semibold">Email address (required)</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} className={fieldClassName} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-topic" className="font-semibold">What is your enquiry about?</label>
          <div className="relative">
            <select id="contact-topic" name="topic" defaultValue="General enquiry" className={`${fieldClassName} appearance-none pr-12`}>
              <option>General enquiry</option>
              <option>Admissions</option>
              <option>School visit</option>
              <option>Learning & school life</option>
            </select>
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-[#231f20]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="font-semibold">Message (required)</label>
          <textarea id="contact-message" name="message" required rows={6} maxLength={1500} className={`${fieldClassName} resize-y`} onInput={(event) => event.currentTarget.setCustomValidity("")} />
        </div>
        <div className="sm:col-span-2">
          <ActionButton type="submit">Open email draft</ActionButton>
          <p className="mt-4 text-sm leading-relaxed text-[#52605b]">
            Prefer to email directly?{" "}
            <a href={`mailto:${schoolContact.email}`} className="break-all underline underline-offset-4">{schoolContact.email}</a>
          </p>
        </div>
      </form>
    </section>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import SectionTitle from "./section-title";
import { schoolContact } from "../../lib/contact";

type PolicyPageProps = {
  title: string;
  introduction: string;
  sections: { title: string; content: ReactNode }[];
};

export default function PolicyPage({ title, introduction, sections }: PolicyPageProps) {
  return (
    <main className="px-6 pt-40 pb-16 sm:px-12 sm:pt-48 sm:pb-24 lg:px-20 lg:pt-52">
      <a className="skip-link" href="#policy-content">Skip to content</a>
      <article id="policy-content" aria-labelledby="policy-title" className="max-w-4xl">
        <h1 id="policy-title" className="text-[clamp(2.75rem,5vw,4.5rem)]! leading-[1.08]! not-italic!">{title}</h1>
        <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
        <p className="mt-6 text-sm text-[#52605b]">Last updated: <time dateTime="2026-12-12">12 December 2026</time></p>
        <p className="mt-6 text-lg leading-relaxed text-[#52605b] sm:text-xl">{introduction}</p>
        <div className="mt-12 space-y-10 [&_a]:text-[#267764] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#231f20]">
          {sections.map(({ title: sectionTitle, content }) => (
            <section key={sectionTitle} className="border-t border-[#231f20]/10 pt-8">
              <SectionTitle className="text-2xl! sm:text-3xl!">{sectionTitle}</SectionTitle>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-[#52605b]">{content}</div>
            </section>
          ))}
          <section className="border-t border-[#231f20]/10 pt-8">
            <SectionTitle className="text-2xl! sm:text-3xl!">Contact us</SectionTitle>
            <p className="mt-4 text-lg leading-relaxed text-[#52605b]">
              For questions about this policy, contact Yovela International Christian School,
              {" "}{schoolContact.location}, at{" "}
              <a href={`mailto:${schoolContact.email}`} className="break-all">{schoolContact.email}</a>.
            </p>
          </section>
        </div>
      </article>
      <nav aria-label="Website policies" className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#231f20]/10 pt-8 text-[#267764]">
        <Link href="/privacy-policy" className="underline-offset-4 hover:underline">Privacy Policy</Link>
        <Link href="/terms" className="underline-offset-4 hover:underline">Terms of Use</Link>
        <Link href="/cookie-policy" className="underline-offset-4 hover:underline">Cookie Policy</Link>
      </nav>
    </main>
  );
}

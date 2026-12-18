import Image from "next/image";
import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";

export default function FaqSection() {
  return (
    <section
      aria-labelledby="admissions-faq-title"
      className="bg-[#f2f8f4] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      <div className="grid overflow-hidden bg-[#1d5147] lg:grid-cols-2">
        <div className="px-7 py-12 sm:p-12 lg:p-16">
          <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-[#f9c577] uppercase">
            Here to help
          </p>
          <SectionTitle id="admissions-faq-title" className="text-white!">
            Have questions about fees or schedules?
          </SectionTitle>
          <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#e1eee8]">
            Our admissions office shares current fee structures and available
            spaces directly — reach out and we’ll respond promptly.
          </p>
          <ActionLink href="/frequently-asked-questions" className="mt-8">
            Frequently Asked Questions
          </ActionLink>
        </div>
        <div className="relative min-h-72 sm:min-h-96">
          <Image
            src="/about/yovela-family.jpg"
            alt="Yovela students smiling together in their green school uniforms"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

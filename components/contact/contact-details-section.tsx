import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";
import { schoolContact } from "../../lib/contact";

export default function ContactDetailsSection() {
  return (
    <section aria-label="Contact information and visits" className="grid gap-12 bg-[#f3f6f3] px-6 py-16 sm:px-12 sm:py-20 md:grid-cols-2 md:gap-16 lg:px-20">
      <div>
        <SectionTitle>Get in touch</SectionTitle>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#52605b]">
          Email us with your questions about admissions, learning, or our
          school community.
        </p>
        <address className="mt-8 not-italic">
          <p className="text-sm font-semibold tracking-wider text-[#52605b] uppercase">Email</p>
          <a href={`mailto:${schoolContact.email}`} className="mt-3 inline-block break-all text-xl font-semibold text-[#267764] underline decoration-[#267764]/30 underline-offset-4 hover:decoration-current sm:text-2xl">
            {schoolContact.email}
          </a>
        </address>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52605b]">
          For an admissions enquiry, please include your child’s intended
          school level and when you hope to join.
        </p>
      </div>
      <div>
        <SectionTitle>Come and meet us</SectionTitle>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#52605b]">
          Get to know Yovela in person. Email us to discuss a visit and confirm
          directions before you travel.
        </p>
        <address className="mt-8 text-xl font-semibold not-italic">{schoolContact.location}</address>
        <a href={schoolContact.mapUrl} className="mt-3 inline-block text-lg font-medium text-[#267764] underline underline-offset-4 hover:text-[#231f20]">
          Search for Yovela on Google Maps <span aria-hidden="true">↗</span>
        </a>
        <div className="mt-8">
          <ActionLink href={`mailto:${schoolContact.email}?subject=School%20visit%20enquiry`}>
            Enquire about a visit
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

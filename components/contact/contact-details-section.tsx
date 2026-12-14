import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";
import { schoolContact } from "../../lib/contact";

export default function ContactDetailsSection() {
  return (
    <section aria-label="Contact information and visits" className="grid gap-12 bg-[#f3f6f3] px-6 py-16 sm:px-12 sm:py-20 md:grid-cols-2 md:gap-16 lg:px-20">
      <div>
        <SectionTitle>Get in touch</SectionTitle>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#52605b]">
          Call or email us with your questions about admissions, learning, or our
          school community.
        </p>
        <address className="mt-8 not-italic">
          <p className="text-lg leading-relaxed">
            Tel:{" "}
            {schoolContact.phoneNumbers.map(({ label, href }, index) => (
              <span key={href} className="inline-block">
                {index > 0 && <span className="mx-2">/</span>}
                <a href={href} className="font-bold underline-offset-4 hover:underline">
                  {label}
                </a>
              </span>
            ))}
          </p>
          <p className="mt-6 text-sm font-semibold tracking-wider text-[#52605b] uppercase">Email</p>
          <div className="mt-3 flex flex-col items-start gap-3">
            {[schoolContact.email, ...schoolContact.officeEmails].map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="break-all text-xl font-semibold text-[#0a66c2]! underline underline-offset-4 hover:text-[#084e94]! sm:text-2xl"
              >
                {email}
              </a>
            ))}
          </div>
        </address>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52605b]">
          For an admissions enquiry, please include your child’s intended
          school level and when you hope to join.
        </p>
      </div>
      <div>
        <SectionTitle>Come and meet us</SectionTitle>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#52605b]">
          Come and experience life at Yovela. Explore our school, meet our
          teachers, and discover a welcoming community for your child.
        </p>
        <address className="mt-6 max-w-xl text-lg leading-relaxed text-[#52605b] not-italic">
          {schoolContact.streetAddress}
        </address>
        <a
          href={schoolContact.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-lg font-medium text-[#0a66c2]! underline underline-offset-4 hover:text-[#084e94]!"
        >
          Search for Yovela on Google Maps
          <svg
            viewBox="0 0 24 24"
            className="size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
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

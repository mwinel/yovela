import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";

export default function VisitSection() {
  return (
    <section aria-labelledby="visit-title" className="bg-[#38a48e]">
      <div className="flex flex-col items-start justify-between gap-8 px-6 py-14 sm:px-12 sm:py-16 md:flex-row md:items-center lg:px-20">
        <div>
          <SectionTitle id="visit-title">Come and meet us.</SectionTitle>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            We would love to get to know your family and share more about
            life at Yovela.
          </p>
        </div>
        <ActionLink href="/contact-us" className="shrink-0">
          Contact us
        </ActionLink>
      </div>
    </section>
  );
}

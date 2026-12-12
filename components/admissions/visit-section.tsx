import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";

export default function VisitSection() {
  return (
    <section aria-labelledby="admissions-visit-title" className="bg-[#38a48e]">
      <div className="flex flex-col items-start justify-between gap-8 px-6 py-14 sm:px-12 sm:py-16 md:flex-row md:items-center lg:px-20">
        <div>
          <SectionTitle id="admissions-visit-title">Experience Yovela</SectionTitle>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            Meet our community and find out what life at Yovela could look like
            for your child. Contact us to discuss a visit.
          </p>
        </div>
        <ActionLink href="/contact-us" className="shrink-0">Arrange a visit</ActionLink>
      </div>
    </section>
  );
}

import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";

export default function VisitSection() {
  return (
    <section aria-labelledby="school-life-visit-title" className="bg-[#38a48e]">
      <div className="flex flex-col items-start justify-between gap-8 px-6 py-14 sm:px-12 sm:py-16 md:flex-row md:items-center lg:px-20">
        <div>
          <SectionTitle id="school-life-visit-title">Experience life at Yovela.</SectionTitle>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            Get in touch to learn more about our school community and visiting Yovela.
          </p>
        </div>
        <ActionLink href="/contact-us" className="shrink-0">
          Contact us
        </ActionLink>
      </div>
    </section>
  );
}

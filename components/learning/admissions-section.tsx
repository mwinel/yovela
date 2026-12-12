import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";

export default function AdmissionsSection() {
  return (
    <section aria-labelledby="learning-admissions-title" className="bg-[#38a48e]">
      <div className="flex flex-col items-start justify-between gap-8 px-6 py-14 sm:px-12 sm:py-16 md:flex-row md:items-center lg:px-20">
        <div>
          <SectionTitle id="learning-admissions-title">Find your next step.</SectionTitle>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            Explore admissions and begin your family’s journey with Yovela.
          </p>
        </div>
        <ActionLink href="/admissions" className="shrink-0">
          Admissions
        </ActionLink>
      </div>
    </section>
  );
}

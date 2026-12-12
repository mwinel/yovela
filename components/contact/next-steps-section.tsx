import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";

export default function NextStepsSection() {
  return (
    <section aria-labelledby="contact-admissions-title" className="bg-[#38a48e]">
      <div className="flex flex-col items-start justify-between gap-8 px-6 py-14 sm:px-12 sm:py-16 md:flex-row md:items-center lg:px-20">
        <div>
          <SectionTitle id="contact-admissions-title">Thinking of joining Yovela?</SectionTitle>
          <p className="mt-4 max-w-xl text-lg leading-relaxed">
            Explore the admissions process and find your family’s next step.
          </p>
        </div>
        <ActionLink href="/admissions" className="shrink-0">Explore admissions</ActionLink>
      </div>
    </section>
  );
}

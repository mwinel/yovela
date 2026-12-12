import ActionLink from "../ui/action-link";

export default function WelcomeSection() {
  return (
    <section
      id="admissions-content"
      aria-labelledby="admissions-title"
      className="px-6 pb-16 sm:px-12 sm:pb-20 lg:px-20"
    >
      <h1 id="admissions-title" className="text-[clamp(2.75rem,5vw,4.5rem)]! leading-[1.08]! not-italic!">
        Admissions
      </h1>
      <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-[#52605b] sm:text-xl">
          <p>
            Welcome to Yovela. Choosing a school is an important step for your
            family, and we are glad you are considering our community.
          </p>
          <p>
            Get to know our Christ-centred approach, explore life at school,
            and talk with us about your child. We look forward to helping you
            understand the admissions process and your next steps.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <ActionLink href="/contact-us">Make an enquiry</ActionLink>
        </div>
      </div>
    </section>
  );
}

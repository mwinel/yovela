export default function IntroSection() {
  return (
    <section
      id="contact-content"
      aria-labelledby="contact-title"
      className="px-6 pb-16 sm:px-12 sm:pb-20 lg:px-20"
    >
      <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-[#267764] uppercase">
        Contact us
      </p>
      <h1 id="contact-title" className="text-[clamp(2.75rem,5vw,4.5rem)]! leading-[1.08]! not-italic!">
        Let’s start a <span className="text-[#267764]!">conversation.</span>
      </h1>
      <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
      <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#52605b] sm:text-xl">
        Whether you are exploring Yovela for your child, planning a visit, or
        have a question about school life, we would love to hear from you.
      </p>
    </section>
  );
}

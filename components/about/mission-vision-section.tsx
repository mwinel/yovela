import SectionTitle from "../ui/section-title";

export default function MissionVisionSection() {
  return (
    <section aria-label="Our mission and vision" className="bg-[#f3f6f3]">
      <div className="grid gap-12 px-6 py-16 sm:px-12 sm:py-20 md:grid-cols-2 md:gap-16 lg:px-20">
        <div>
          <SectionTitle>Our mission</SectionTitle>
          <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
          <p className="mt-6 text-lg leading-relaxed text-[#52605b]">
            To nurture children through Christ-centred learning, helping them
            develop the knowledge, character, and confidence to serve others
            and live with purpose.
          </p>
        </div>
        <div>
          <SectionTitle>Our vision</SectionTitle>
          <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
          <p className="mt-6 text-lg leading-relaxed text-[#52605b]">
            A generation rooted in faith, inspired to keep learning, and
            equipped to make a positive difference in their communities.
          </p>
        </div>
      </div>
    </section>
  );
}

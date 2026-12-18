import SectionTitle from "../ui/section-title";

export default function MissionVisionSection() {
  return (
    <section aria-label="Our mission and vision" className="bg-[#f3f6f3]">
      <div className="grid gap-12 px-6 py-16 sm:px-12 sm:py-20 md:grid-cols-2 md:gap-16 lg:px-20">
        <div>
          <SectionTitle>Our mission</SectionTitle>
          <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
          <p className="mt-6 text-lg leading-relaxed text-[#52605b]">
            To partner with Christian families to provide a conducive
            environment for spiritually-based discipleship through excellence in
            spiritual, academic, social, and physical development from a
            biblical worldview.
          </p>
        </div>
        <div>
          <SectionTitle>Our motto</SectionTitle>
          <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
          <p className="mt-6 text-lg leading-relaxed text-[#52605b]">
            Raising transformational leaders.
          </p>
        </div>
      </div>
    </section>
  );
}

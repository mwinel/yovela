import Image from "next/image";
import SectionTitle from "../ui/section-title";

export default function CommunitySection() {
  return (
    <section
      aria-labelledby="school-life-community-title"
      className="grid items-center gap-10 px-6 py-16 sm:gap-12 sm:px-12 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-20"
    >
      <div>
        <SectionTitle id="school-life-community-title">Growing together</SectionTitle>
        <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#52605b] sm:text-xl">
          Faith and character are part of life at Yovela. We encourage children
          to care for others, recognise their God-given talents, and consider
          how they can make a positive difference in their community.
        </p>
      </div>
      <div className="relative aspect-[3/2] overflow-hidden border-[8px] border-white bg-[#eef4f1] shadow-[0_18px_45px_rgb(0_0_0_/_12%)] sm:border-[12px] lg:border-[14px]">
        <Image
          src="/learning/secondary.jpg"
          alt="Yovela students in green uniforms seated together at a school gathering"
          fill
          sizes="(max-width: 639px) calc(100vw - 60px), (max-width: 1023px) calc(100vw - 120px), calc(50vw - 126px)"
          className="object-cover object-top"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/10" />
      </div>
    </section>
  );
}

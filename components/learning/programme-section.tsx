import Image from "next/image";
import SectionTitle from "../ui/section-title";
import { programmeColours } from "../../lib/programme-colours";

type ProgrammeSectionProps = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tone: keyof typeof programmeColours;
  imageOnLeft?: boolean;
};

export default function ProgrammeSection({
  id,
  title,
  description,
  image,
  imageAlt,
  tone,
  imageOnLeft = false,
}: ProgrammeSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="grid items-center gap-10 px-6 py-16 sm:gap-12 sm:px-12 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-20"
    >
      <div className={imageOnLeft ? "lg:col-start-2 lg:row-start-1" : ""}>
        <SectionTitle id={`${id}-title`} className={programmeColours[tone].text}>
          {title}
        </SectionTitle>
        <div className={`mt-5 h-1 w-10 ${programmeColours[tone].background}`} aria-hidden="true" />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#52605b] sm:text-xl">
          {description}
        </p>
      </div>
      <div className={`relative aspect-[4/3] overflow-hidden border-[8px] border-white bg-[#eef4f1] shadow-[0_18px_45px_rgb(0_0_0_/_12%)] sm:border-[12px] lg:border-[14px] ${imageOnLeft ? "lg:col-start-1 lg:row-start-1" : ""}`}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 639px) calc(100vw - 60px), (max-width: 1023px) calc(100vw - 120px), calc(50vw - 126px)"
          className="object-cover object-top"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/10" />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-3 ${programmeColours[tone].background}`}
        />
      </div>
    </section>
  );
}

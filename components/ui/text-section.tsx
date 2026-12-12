import type { ReactNode } from "react";
import SectionTitle from "./section-title";

type TextSectionProps = {
  title: string;
  titleId: string;
  children: ReactNode;
};

export default function TextSection({
  title,
  titleId,
  children,
}: TextSectionProps) {
  return (
    <section
      aria-labelledby={titleId}
      className="grid gap-6 border-t border-[#231f20]/10 px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-20"
    >
      <SectionTitle id={titleId}>{title}</SectionTitle>
      <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-[#52605b] sm:text-xl">
        {children}
      </div>
    </section>
  );
}

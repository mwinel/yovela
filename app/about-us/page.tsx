import type { Metadata } from "next";
import Image from "next/image";
import IntroSection from "../../components/about/intro-section";
import TextSection from "../../components/ui/text-section";
import MissionVisionSection from "../../components/about/mission-vision-section";
import ValuesSection from "../../components/about/values-section";
import VisitSection from "../../components/about/visit-section";
import ActionLink from "../../components/ui/action-link";
import SectionTitle from "../../components/ui/section-title";
import GovernorsSection from "../../components/about/governors-section";

export const metadata: Metadata = {
  title: "About Us | Yovela International Christian School",
  alternates: { canonical: "/about-us" },
  description:
    "Get to know Yovela International Christian School: our Christian foundation, our purpose, and the values that guide our community.",
};

export default function AboutPage() {
  return (
    <main className="pt-40 sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#about-content">
        Skip to content
      </a>
      <IntroSection />
      <TextSection title="Who we are" titleId="who-we-are-title">
        <p>
          Yovela is a Christian International School in Kampala, Uganda, raising the next
          generation of leaders who will transform their world. Yovela is a
          place where faith and learning come together.
        </p>
        <p>
          We believe education should nurture the whole child: their mind, their
          character, and their relationship with God and others. Together with
          families, we seek to help each child feel known, supported, and ready
          for life.
        </p>
      </TextSection>
      {/* Draft mission, vision, and values for school review. */}
      <MissionVisionSection />
      <ValuesSection />
      <VisitSection />
      <section
        aria-labelledby="faith-invitation-title"
        className="bg-[#f2f8f4] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
      >
        <div className="grid overflow-hidden bg-[#1d5147] lg:grid-cols-2">
          <div className="px-7 py-12 sm:p-12 lg:p-16">
            <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-[#f9c577] uppercase">
              The heart of Yovela
            </p>
            <SectionTitle id="faith-invitation-title" className="text-white!">
              A faith that shapes
              <br />
              every day.
            </SectionTitle>
            <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#e1eee8]">
              Behind the lessons, friendships, and moments of discovery is our
              faith in Jesus Christ. Explore the beliefs that guide how we
              teach, care, and grow together.
            </p>
            <ActionLink href="/statement-of-faith" className="mt-8">
              Read our Statement of Faith
            </ActionLink>
          </div>
          <div className="relative min-h-72 sm:min-h-96">
            <Image
              src="/faith/statement-of-faith.png"
              alt="An open Bible and a wooden cross in warm morning light"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
      <GovernorsSection />
    </main>
  );
}

import type { Metadata } from "next";
import IntroSection from "../../components/about/intro-section";
import TextSection from "../../components/ui/text-section";
import MissionVisionSection from "../../components/about/mission-vision-section";
import ValuesSection from "../../components/about/values-section";
import VisitSection from "../../components/about/visit-section";

export const metadata: Metadata = {
  title: "About Us | Yovela International Christian School",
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
          Yovela International Christian School brings faith and learning
          together. We believe education should nurture the whole child:
          their mind, their character, and their relationship with God and
          others. Together with families, we seek to help each child feel
          known, supported, and ready for life.
        </p>
      </TextSection>
      {/* Draft mission, vision, and values for school review. */}
      <MissionVisionSection />
      <ValuesSection />
      <VisitSection />
    </main>
  );
}

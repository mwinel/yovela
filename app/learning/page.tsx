import type { Metadata } from "next";
import IntroSection from "../../components/learning/intro-section";
import ProgrammesSection from "../../components/learning/programmes-section";
import AdmissionsSection from "../../components/learning/admissions-section";
import TextSection from "../../components/ui/text-section";
import ActivitiesSection from "../../components/learning/activities-section";

export const metadata: Metadata = {
  title: "Learning | Yovela International Christian School",
  alternates: { canonical: "/learning" },
  description:
    "Explore learning at Yovela, from Early Years to Primary and Secondary School, with a personalised, Christ-centred approach.",
};

export default function LearningPage() {
  return (
    <main className="pt-40 sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#learning-content">
        Skip to content
      </a>
      <IntroSection />
      <TextSection title="How we learn" titleId="learning-approach-title">
        <p>
          Faith and learning go hand in hand at Yovela. Personalised teaching
          supports each learner at their own pace, with attention to academic
          progress, character, and spiritual growth.
        </p>
        <p>
          Our ACE curriculum brings a biblical foundation to individualised
          learning. Alongside their studies, children can explore their talents
          through practical experiences, sports, and creative activities.
        </p>
      </TextSection>
      <ProgrammesSection />
      <ActivitiesSection />
      <AdmissionsSection />
    </main>
  );
}

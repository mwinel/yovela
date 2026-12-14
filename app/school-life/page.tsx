import type { Metadata } from "next";
import IntroSection from "../../components/school-life/intro-section";
import ActivitiesSection from "../../components/school-life/activities-section";
import CommunitySection from "../../components/school-life/community-section";
import VisitSection from "../../components/school-life/visit-section";
import TextSection from "../../components/ui/text-section";

export const metadata: Metadata = {
  title: "School Life | Yovela International Christian School",
  alternates: { canonical: "/school-life" },
  description:
    "Discover life beyond the classroom at Yovela: sports, arts, clubs, and a school community rooted in faith.",
};

export default function SchoolLifePage() {
  return (
    <main className="pt-40 sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#school-life-content">
        Skip to content
      </a>
      <IntroSection />
      <TextSection
        title="Life beyond the classroom"
        titleId="beyond-classroom-title"
      >
        <p>
          School is a place to build friendships, explore interests, and
          discover new strengths. At Yovela, sports, arts, and clubs complement
          classroom learning, giving children opportunities to develop their
          talents.
        </p>
        <p>
          Our Christian foundation guides how we grow together, with care for
          each child’s character, spiritual growth, and sense of belonging.
        </p>
      </TextSection>
      <ActivitiesSection />
      <CommunitySection />
      <VisitSection />
    </main>
  );
}

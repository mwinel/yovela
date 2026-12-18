import type { Metadata } from "next";
import HomeHero from "../components/home/hero";
import LearningSection from "../components/home/learning-section";
import NewsSection from "../components/home/news-section";
import CampusSection from "../components/home/campus-section";
import DifferenceSection from "../components/home/difference-section";
import WhyChooseUsSection from "../components/home/why-choose-us-section";
import PrincipalsMessageSection from "../components/home/principals-message-section";
import UtilityRail from "../components/ui/utility-rail";
import { homeCampusPhotos } from "../lib/home-campus";
import { homeNewsItems } from "../lib/home-news";

export const metadata: Metadata = {
  title: "ACE Curriculum School in Kampala | Yovela",
  description:
    "Discover Yovela International Christian School in Kampala, Uganda, offering the ACE curriculum with personalised learning and a biblical foundation.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <UtilityRail
        links={[
          {
            label: "News",
            href: "/news",
            tone: "news",
          },
          { label: "Parent", href: "/admissions", tone: "parent" },
          {
            label: "Apply",
            href: "/admissions",
            tone: "apply",
          },
        ]}
      />
      <a className="skip-link" href="#hero-content">
        Skip to content
      </a>
      <HomeHero
        videoSrc={process.env.SCHOOL_HERO_VIDEO_URL}
        imageSrc="/hero/placeholder.jpg"
        label="Welcome to Yovela"
        heading={
          <>
            Rooted in faith,
            <br />
            Ready for life.
          </>
        }
      />
      <LearningSection />
      <WhyChooseUsSection />
      <PrincipalsMessageSection />
      <DifferenceSection />
      <CampusSection photos={homeCampusPhotos} />
      <NewsSection items={homeNewsItems} />
    </main>
  );
}

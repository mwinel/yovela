import type { Metadata } from "next";
import HomeHero from "../components/home/hero";
import LearningSection from "../components/home/learning-section";
import NewsSection from "../components/home/news-section";
import CampusSection from "../components/home/campus-section";
import DifferenceSection from "../components/home/difference-section";
import UtilityRail from "../components/ui/utility-rail";
import { homeCampusPhotos } from "../lib/home-campus";
import { homeNewsItems } from "../lib/home-news";

export const metadata: Metadata = {
  title: "Yovela International Christian School | Kampala, Uganda",
  description:
    "Rooted in faith. Ready for life. Explore Yovela International Christian School, a Christ-centred learning community in Kampala, Uganda.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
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
      <main>
        <a className="skip-link" href="#hero-content">
          Skip to content
        </a>
        <HomeHero
          videoSrc={process.env.SCHOOL_HERO_VIDEO_URL}
          imageSrc="/hero/placeholder.jpg"
          label="Welcome to Yovela"
          heading={
            <>
              Rooted in faith
              <br />
              Ready for life<span className="text-black!">.</span>
            </>
          }
        />
        <LearningSection />
      </main>
      <DifferenceSection />
      <CampusSection photos={homeCampusPhotos} />
      <NewsSection items={homeNewsItems} />
    </>
  );
}

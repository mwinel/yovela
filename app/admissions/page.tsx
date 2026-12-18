import type { Metadata } from "next";
import Image from "next/image";
import WelcomeSection from "../../components/admissions/welcome-section";
import ProcessSection from "../../components/admissions/process-section";
import RequiredDocumentsSection from "../../components/admissions/next-steps-section";
import VisitSection from "../../components/admissions/visit-section";
import FaqSection from "../../components/admissions/faq-section";

export const metadata: Metadata = {
  title: "Admissions | Yovela International Christian School",
  alternates: { canonical: "/admissions" },
  description:
    "Explore admissions at Yovela International Christian School, from your first enquiry to application, assessment, and joining our community.",
};

export default function AdmissionsPage() {
  return (
    <main className="pt-40 sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#admissions-content">
        Skip to content
      </a>
      <WelcomeSection />
      <div className="relative h-[clamp(260px,40vw,600px)] w-full overflow-hidden">
        <Image
          src="/hero/placeholder.jpg"
          alt="Yovela students smiling together in their green school uniforms"
          fill
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
      </div>
      <ProcessSection />
      <RequiredDocumentsSection />
      <FaqSection />
      <VisitSection />
    </main>
  );
}

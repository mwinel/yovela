import type { Metadata } from "next";
import IntroSection from "../../components/contact/intro-section";
import ContactDetailsSection from "../../components/contact/contact-details-section";
import ContactFormSection from "../../components/contact/contact-form-section";
import MapSection from "../../components/contact/map-section";
import NextStepsSection from "../../components/contact/next-steps-section";

export const metadata: Metadata = {
  title: "Contact Us | Yovela International Christian School",
  alternates: { canonical: "/contact-us" },
  description:
    "Get in touch with Yovela International Christian School in Kampala, Uganda. Ask about admissions, school life, or arranging a visit.",
};

export default function ContactPage() {
  return (
    <main className="pt-40 sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#contact-content">
        Skip to content
      </a>
      <IntroSection />
      <ContactDetailsSection />
      <ContactFormSection />
      <MapSection />
      <NextStepsSection />
    </main>
  );
}

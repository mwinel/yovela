import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "../../components/ui/policy-page";

export const metadata: Metadata = {
  title: "Terms of Use | Yovela International Christian School",
  description: "Terms for using the Yovela International Christian School website.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Use"
      introduction="These terms describe the use of the Yovela International Christian School website. The website provides general information about the school, its learning programmes, and admissions."
      sections={[
        {
          title: "Using this website",
          content: <p>Please use the website lawfully and respectfully. Do not attempt to disrupt its operation, gain unauthorised access, introduce harmful software, or misuse its contact features.</p>,
        },
        {
          title: "School information and admissions",
          content: <p>Programmes, availability, fees, and admissions arrangements may change. Confirm important details directly with the school before making decisions. An enquiry, application, or visit request is not an offer of admission or a confirmed booking. Enrolment is governed by the separate arrangements provided by the school.</p>,
        },
        {
          title: "Website content",
          content: <p>Text, photographs, logos, and other materials belong to the school or their respective owners. You may view and share links to the website for personal information. Please obtain permission before reproducing school materials for commercial use or implying endorsement by the school.</p>,
        },
        {
          title: "Contact and third-party services",
          content: <p>The contact form opens an email draft; it does not send messages automatically. External links, email applications, and embedded maps are operated by other providers and are subject to their own terms. Contact the school if you need an alternative way to obtain information.</p>,
        },
        {
          title: "Availability and accuracy",
          content: <p>The website may be updated or temporarily unavailable, and information may contain errors. Let us know if something appears incorrect. Nothing in these terms excludes rights or obligations that cannot lawfully be excluded.</p>,
        },
        {
          title: "Privacy and changes",
          content: <p>Read our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/cookie-policy">Cookie Policy</Link> for information about data handling. These terms may be revised as the website changes; the date above identifies the latest revision.</p>,
        },
      ]}
    />
  );
}

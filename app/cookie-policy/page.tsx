import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "../../components/ui/policy-page";

export const metadata: Metadata = {
  title: "Cookie Policy | Yovela International Christian School",
  description: "Cookies, third-party maps, and browser choices on the Yovela website.",
};

export default function CookiePolicyPage() {
  return (
    <PolicyPage
      title="Cookie Policy"
      introduction="This policy explains cookies and similar technologies relevant to this website, including services embedded from other providers."
      sections={[
        {
          title: "What cookies are",
          content: <p>Cookies are small files a website or service stores in your browser. They can support essential functions, remember preferences, or help a provider understand how its services are used.</p>,
        },
        {
          title: "Our website",
          content: <p>The website does not currently include advertising or analytics tools, and its contact form does not store your message in cookies or browser storage. Hosting and security services may use technical storage or cookies depending on the environment in which the site is served.</p>,
        },
        {
          title: "Google Maps",
          content: <p>The contact page contains an embedded Google Map. When it loads, your browser connects to Google. Google may use cookies or similar technologies according to its settings and your account or browser preferences. See <a href="https://policies.google.com/technologies/cookies">how Google uses cookies</a> and its <a href="https://policies.google.com/privacy">Privacy Policy</a> for details.</p>,
        },
        {
          title: "Managing cookies",
          content: <p>You can review, block, or delete cookies using your browser settings, including controls for third-party cookies. Blocking third-party services may affect the embedded map. You can still contact the school by email. Google also offers its own privacy and account controls.</p>,
        },
        {
          title: "More information and updates",
          content: <p>See our <Link href="/privacy-policy">Privacy Policy</Link> for information about enquiries and other data handling. This policy may change when website services change; the date above identifies the latest revision.</p>,
        },
      ]}
    />
  );
}

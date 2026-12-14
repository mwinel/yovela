import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "../../components/ui/policy-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Yovela International Christian School",
  description: "How information is handled when you visit Yovela’s website or contact the school.",
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      introduction="This notice describes information handled through the Yovela International Christian School website and enquiries made through its contact links. It does not replace information provided separately during admissions or enrolment."
      sections={[
        {
          title: "Information you share",
          content: <p>When you email the school, your enquiry may include your name, email address, enquiry topic, and message. Please share only the details needed to answer your question. Avoid sending sensitive information about a child through a general enquiry.</p>,
        },
        {
          title: "How the contact form works",
          content: <p>The contact form prepares a draft in your email app. Completing the form does not submit it to a website server or send a message automatically. Your email provider handles the draft and delivery when you choose to send it. The school receives the information included in the email you send.</p>,
        },
        {
          title: "Why information is used",
          content: <p>Information supplied in an enquiry is used to respond to your questions, discuss admissions or visits, and continue the conversation you have requested. Admissions and pupil records may require additional information and separate privacy information from the school.</p>,
        },
        {
          title: "Website services and external links",
          content: <p>Website hosting and email services may process technical information, such as IP addresses, browser details, and delivery records. The contact page embeds Google Maps, which connects your browser to Google when loaded. Google’s handling of this information is described in its <a href="https://policies.google.com/privacy">Privacy Policy</a>. Other external websites and your email provider have their own policies.</p>,
        },
        {
          title: "Cookies",
          content: <p>For information about cookies, embedded maps, and browser controls, see our <Link href="/cookie-policy">Cookie Policy</Link>.</p>,
        },
        {
          title: "Retention and your choices",
          content: <p>You can ask the school about the information it holds about you, how long it is retained, or request access, correction, or deletion where applicable. Requests are subject to applicable legal requirements and any records the school must retain. Contact the school for the retention arrangements relevant to your enquiry.</p>,
        },
        {
          title: "Privacy concerns and updates",
          content: <p>Contact the school with privacy questions or concerns. You may also contact Uganda’s <a href="https://pdpo.go.ug/">Personal Data Protection Office</a>. This notice may be updated as the website or its services change; the date above identifies the latest revision.</p>,
        },
      ]}
    />
  );
}

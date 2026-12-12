import ActionLink from "../ui/action-link";
import SectionTitle from "../ui/section-title";
import { schoolUrl } from "../../lib/navigation";

const steps = [
  {
    id: "application",
    title: "Application",
    description:
      "Complete an application form and attach your child’s school reports. Contact the school if you need help getting started or have questions about the documents to provide.",
  },
  {
    id: "interview-assessment",
    title: "Interview & assessment",
    description:
      "After registration, you and your child will be invited to an interview with the academic team. This is an opportunity to discuss your child’s learning and ask questions.",
  },
  {
    id: "registration",
    title: "Registration & caution money",
    description:
      "Contact the school for current registration requirements and caution money details, including the applicable amounts and payment arrangements.",
  },
  {
    id: "admission",
    title: "Admission",
    description:
      "Once admission is confirmed, speak with the school about your child’s start date and what to prepare for joining the Yovela community.",
  },
];

export default function ProcessSection() {
  return (
    <section aria-labelledby="application-process-title" className="bg-[#f3f6f3] px-6 py-16 sm:px-12 sm:py-20 lg:px-20">
      <SectionTitle id="application-process-title">Our application process</SectionTitle>
      <nav aria-label="Application steps" className="mt-10">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ id, title }, index) => (
            <li key={id}>
              <a href={`#${id}`} className="flex h-full items-center gap-4 border-b-2 border-[#38a48e]/30 py-5 text-lg font-semibold hover:border-[#f9a72b] hover:text-[#267764]">
                <span className="text-2xl font-bold text-[#267764]">{index + 1}.</span>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ol className="mt-8 divide-y divide-[#231f20]/10">
        {steps.map(({ id, title, description }, index) => (
          <li key={id} id={id} className="grid gap-4 py-9 sm:grid-cols-[64px_1fr] sm:gap-8 sm:py-12">
            <span aria-hidden="true" className="text-4xl font-bold text-[#267764]">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl">{title}</h3>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#52605b]">{description}</p>
              {id === "application" && (
                <ActionLink href={`${schoolUrl}/admissions/process`} className="mt-6">
                  Application information
                </ActionLink>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

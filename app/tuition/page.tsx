import type { Metadata } from "next";
import ActionLink from "../../components/ui/action-link";
import SectionTitle from "../../components/ui/section-title";

export const metadata: Metadata = {
  title: "Tuition & Fees | Yovela International Christian School",
  description:
    "View tuition per term and additional fees at Yovela International Christian School, from Early Years to Grade 12. All amounts are in Ugandan shillings.",
  alternates: { canonical: "/tuition" },
};

type Fee = { label: string; amount: string; note?: string };

const tuitionFees: Fee[] = [
  { label: "Early Years", amount: "2,695,000" },
  { label: "Grades 1–3", amount: "3,225,000" },
  { label: "Grades 4–6", amount: "3,524,000" },
  { label: "Grades 7–9", amount: "3,762,000" },
  { label: "Grades 10–12", amount: "3,872,000" },
];

const otherFees: Fee[] = [
  { label: "ACE registration fee", amount: "200,000", note: "One-off and non-refundable" },
  { label: "Diagnostic / assessment fee", amount: "150,000" },
  { label: "School uniform", amount: "400,000" },
  { label: "ICDL — Grades 6–10", amount: "1,000,000", note: "One-off" },
  { label: "ICCE certification — Grade 8", amount: "1,300,000", note: "General Certificate · One-off" },
  { label: "ICCE certification — Grade 10", amount: "1,300,000", note: "Intermediate Certificate · One-off" },
  { label: "ICCE certification — Grade 11", amount: "1,300,000", note: "One-off" },
  { label: "ICCE certification — Grade 12", amount: "1,300,000", note: "Advanced Level · One-off" },
];

function FeeTable({ fees, caption, amountHeading = "Amount (UGX)" }: { fees: Fee[]; caption: string; amountHeading?: string }) {
  return (
    <table className="mt-8 w-full border-collapse text-left text-sm sm:text-lg">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-[#1d5147] text-white">
        <tr>
          <th scope="col" className="px-3 py-4 font-semibold sm:px-6">Description</th>
          <th scope="col" className="px-3 py-4 text-right font-semibold sm:px-6">{amountHeading}</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#dce5e0]">
        {fees.map(({ label, amount, note }) => (
          <tr key={label} className="even:bg-[#f3f6f3]">
            <th scope="row" className="px-3 py-5 font-semibold sm:px-6">
              {label}
              {note && <span className="mt-1 block text-sm font-normal text-[#52605b]">{note}</span>}
            </th>
            <td className="px-3 py-5 text-right whitespace-nowrap tabular-nums sm:px-6">{amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function TuitionPage() {
  return (
    <main className="pt-40 text-[#231f20] sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#tuition-content">Skip to content</a>
      <section id="tuition-content" aria-labelledby="tuition-title" className="px-6 pb-16 sm:px-12 sm:pb-20 lg:px-20">
        <h1 id="tuition-title" className="text-[clamp(2.75rem,5vw,4.5rem)]! leading-[1.08]! not-italic!">Tuition &amp; fees</h1>
        <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#52605b] sm:text-xl">
          Explore tuition and additional costs for your child’s learning journey at Yovela. Tuition is charged per term. All amounts are in Ugandan shillings (UGX).
        </p>
      </section>
      <div className="px-6 pb-16 sm:px-12 sm:pb-24 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <section aria-labelledby="tuition-fees-title">
            <SectionTitle id="tuition-fees-title" className="text-[#267764]">Tuition</SectionTitle>
            <FeeTable fees={tuitionFees} caption="Tuition fees per term by learning stage, in Ugandan shillings" amountHeading="Per term (UGX)" />
          </section>
          <section aria-labelledby="other-costs-title" className="mt-16 sm:mt-20">
            <SectionTitle id="other-costs-title" className="text-[#267764]">Other costs</SectionTitle>
            <FeeTable fees={otherFees} caption="Additional school costs, in Ugandan shillings" />
          </section>
          <aside aria-labelledby="fee-notes-title" className="mt-10 border-l-4 border-[#f9a72b] bg-[#f3f6f3] p-6 sm:p-8">
            <h2 id="fee-notes-title" className="text-xl font-bold">Please note</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed">
              <li>Year 7 students are required to purchase laptops through the school.</li>
              <li>Additional fees apply for certain clubs.</li>
            </ul>
          </aside>
        </div>
      </div>
      <section aria-labelledby="tuition-enquiry-title" className="bg-[#f3f6f3] px-6 py-16 sm:px-12 sm:py-20 lg:px-20">
        <SectionTitle id="tuition-enquiry-title" className="text-[#267764]">Questions about fees?</SectionTitle>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#52605b]">Our team can help you understand the fees and plan your child’s next steps.</p>
        <ActionLink href="/contact-us" className="mt-8">Make an enquiry</ActionLink>
      </section>
    </main>
  );
}

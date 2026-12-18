import SectionTitle from "../ui/section-title";

const requiredDocuments = [
  "Completed application form",
  "Child’s birth certificate (copy)",
  "Two recent passport-size photos",
  "Previous school report card / transfer letter",
  "Immunisation record",
  "Parent/guardian national ID or passport (copy)",
] as const;

export default function RequiredDocumentsSection() {
  return (
    <section aria-labelledby="required-documents-title" className="px-6 py-16 sm:px-12 sm:py-24 lg:px-20">
      <SectionTitle id="required-documents-title">Required documents</SectionTitle>
      <ul className="mt-10 max-w-5xl divide-y divide-[#dce5e0]">
        {requiredDocuments.map((document) => (
          <li key={document} className="flex items-baseline gap-4 py-5 text-lg leading-relaxed text-[#231f20] sm:gap-5 sm:text-xl">
            <span aria-hidden="true" className="shrink-0 font-bold text-[#267764]">✓</span>
            <span>{document}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

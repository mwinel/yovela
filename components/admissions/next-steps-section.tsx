import Link from "next/link";
import SectionTitle from "../ui/section-title";

const links = [
  {
    title: "Explore learning",
    description: "Get to know our approach and programmes, from Early Years to Secondary School.",
    href: "/learning",
  },
  {
    title: "Discover school life",
    description: "See how friendships, faith, and opportunities beyond the classroom shape our community.",
    href: "/school-life",
  },
  {
    title: "Ask a question",
    description: "Talk to us about applications, current fees, or arranging a visit for your family.",
    href: "/contact-us",
  },
];

export default function NextStepsSection() {
  return (
    <section aria-labelledby="admissions-learn-more-title" className="px-6 py-16 sm:px-12 sm:py-24 lg:px-20">
      <SectionTitle id="admissions-learn-more-title">Learn more</SectionTitle>
      <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
        {links.map(({ title, description, href }) => (
          <li key={href} className="border-t-2 border-[#f9a72b] pt-6">
            <h3 className="text-2xl font-semibold text-[#267764]">
              <Link href={href} className="underline-offset-4 hover:underline">{title} <span aria-hidden="true">↗</span></Link>
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-[#52605b]">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

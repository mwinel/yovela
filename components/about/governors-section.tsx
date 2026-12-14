import Image from "next/image";
import SectionTitle from "../ui/section-title";

const governors = [
  {
    id: "education",
    name: "Dr. Oboyo Oludhe",
    role: "Ministry of Education Collaboration & Registration",
    image: "/about/governors/governor-1.png",
  },
  {
    id: "finance",
    name: "Dr. Oboyo Oludhe",
    role: "Finance Management",
    image: "/about/governors/governor-2.png",
  },
  {
    id: "infrastructure",
    name: "Dr. Oboyo Oludhe",
    role: "Infrastructure development",
    image: "/about/governors/governor-3.png",
  },
];

export default function GovernorsSection() {
  return (
    <section
      aria-labelledby="governors-title"
      className="border-t border-[#231f20]/10 bg-[#fff9ef] px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-[#267764] uppercase">
        Guiding our school
      </p>
      <SectionTitle id="governors-title">Board of Governors</SectionTitle>
      <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
      <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {governors.map(({ id, name, role, image }) => (
          <li key={id}>
            <div className="relative aspect-[4/5] overflow-hidden border-[8px] border-white bg-[#eef4f1] shadow-[0_12px_30px_rgb(0_0_0_/_8%)]">
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 50vw, 33vw"
                className="object-cover object-top"
              />
            </div>
            <h3 className="mt-6 text-xl font-bold">{name}</h3>
            <p className="mt-2 text-base leading-relaxed text-[#52605b]">
              {role}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

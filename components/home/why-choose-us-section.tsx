import SectionTitle from "../ui/section-title";

const reasons = [
  {
    name: "ACE",
    logo: "/accreditation/ace.jpg",
    title: "Individualised ACE PACEs",
    description:
      "Accelerated Christian Education offers a complete, self-instructional curriculum that integrates Bible truths and character values throughout all subjects and grade levels.",
  },
  {
    name: "ICCE",
    logo: "/accreditation/icce.jpg",
    title: "ICCE Certificate",
    description:
      "The International Certificate of Christian Education is a baccalaureate-style programme comprising two certificate tracks: academic and achievement.",
  },
  {
    name: "ICDL",
    logo: "/accreditation/icdl.webp",
    title: "ICDL Certification",
    description:
      "An ICDL Accredited Training Centre preparing students with recognised, internationally certified digital skills. The ICDL certification is a globally recognised information and communication technology (ICT) and digital literacy qualification.",
  },
] as const;

export default function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="bg-white p-6 text-[#231f20] sm:p-12 lg:p-20"
    >
      <SectionTitle id="why-choose-us-title" className="mb-8 lg:mb-12">
        Why <span className="text-[#267764]">choose us</span>
      </SectionTitle>
      <div className="grid overflow-hidden border border-[#dce5e0] md:grid-cols-3">
        {reasons.map(({ name, logo, title, description }) => (
          <article
            key={name}
            className="border-b border-[#dce5e0] p-6 last:border-b-0 sm:p-8 md:border-r md:border-b-0 md:last:border-r-0 lg:p-10"
          >
            <div className="relative mx-auto mb-10 h-28 w-3/4 lg:h-36">
              <Image
                src={logo}
                alt={`${name} logo`}
                fill
                sizes="(max-width: 767px) 80vw, 30vw"
                className="object-contain"
              />
            </div>
            <h3 className="text-2xl leading-tight font-bold tracking-tight">
              {title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-[#52605b] lg:text-lg">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
import Image from "next/image";

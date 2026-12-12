import SectionTitle from "../ui/section-title";

const values = [
  {
    title: "Faith",
    description:
      "Putting Christ at the centre of how we learn, live, and care for one another.",
  },
  {
    title: "Character",
    description:
      "Encouraging honesty, responsibility, and the courage to do what is right.",
  },
  {
    title: "Community",
    description:
      "Building a place of belonging, where we listen, serve, and grow together.",
  },
];


export default function ValuesSection() {
  return (
    <section
      aria-labelledby="values-title"
      className="px-6 py-16 sm:px-12 sm:py-24 lg:px-20"
    >
      <SectionTitle id="values-title">What guides us</SectionTitle>
      <dl className="mt-10 grid gap-9 md:grid-cols-3 md:gap-12">
        {values.map(({ title, description }) => (
          <div key={title} className="border-t-2 border-[#f9a72b] pt-6">
            <dt className="text-2xl font-semibold text-[#267764]">{title}</dt>
            <dd className="mt-3 text-lg leading-relaxed text-[#52605b]">
              {description}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

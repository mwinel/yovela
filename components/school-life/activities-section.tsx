import SectionTitle from "../ui/section-title";

const activities = [
  {
    title: "Sports & movement",
    description:
      "Opportunities to get active, enjoy being part of a team, and build confidence through shared effort.",
  },
  {
    title: "Arts & creativity",
    description:
      "Space to express ideas, explore imagination, and discover creative talents beyond everyday studies.",
  },
  {
    title: "Clubs",
    description:
      "A chance to explore interests with others, try something new, and build friendships through shared discoveries.",
  },
];

export default function ActivitiesSection() {
  return (
    <section aria-labelledby="activities-title" className="bg-[#f3f6f3] px-6 py-16 sm:px-12 sm:py-20 lg:px-20">
      <SectionTitle id="activities-title">Discover what you enjoy</SectionTitle>
      <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
        {activities.map(({ title, description }) => (
          <div key={title} className="border-t-2 border-[#f9a72b] pt-6">
            <h3 className="text-2xl font-semibold text-[#267764]">{title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-[#52605b]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

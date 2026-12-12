import ProgrammeSection from "./programme-section";

const programmes = [
  {
    id: "early-years",
    tone: "earlyYears",
    title: "Early Years",
    description:
      "A nurturing start, with play-based activities that build foundational skills and encourage curiosity. Young learners discover the joy of learning in a caring environment.",
    image: "/learning/early-years.jpg",
    imageAlt: "Two young Yovela learners wearing white school T-shirts",
  },
  {
    id: "primary-school",
    tone: "primary",
    title: "Primary School",
    description:
      "Building on early foundations through personalised learning and growing independence. Academic progress goes alongside critical thinking and character development, helping children approach new challenges with confidence.",
    image: "/learning/primary.jpg",
    imageAlt: "Yovela students gathered in front of the school banner",
  },
  {
    id: "secondary-school",
    tone: "secondary",
    title: "Secondary School",
    description:
      "Deepening knowledge, strengthening critical thinking, and developing character. Our Christ-centred approach supports learners as they prepare for further education and life beyond school.",
    image: "/learning/secondary.jpg",
    imageAlt: "Yovela students in green uniforms seated together at a school gathering",
  },
] as const;

export default function ProgrammesSection() {
  return (
    <div className="bg-[#f3f6f3]">
      {programmes.map((programme, index) => (
        <ProgrammeSection
          key={programme.id}
          {...programme}
          imageOnLeft={index % 2 === 0}
        />
      ))}
    </div>
  );
}

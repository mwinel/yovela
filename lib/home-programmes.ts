import { schoolUrl } from "./navigation";

export const homeLearningProgrammes = [
  {
    title: "Early Years",
    description:
      "A nurturing start where play, curiosity and faith help young children discover the joy of learning.",
    image: "/learning/early-years.jpg",
    href: `${schoolUrl}/admissions/process`,
    colour: "bg-[#8545a5]/90",
    offset: "",
  },
  {
    title: "Primary School",
    description:
      "Personalised learning builds strong foundations, growing independence and confidence at every step.",
    image: "/learning/primary.jpg",
    href: `${schoolUrl}/acdemics/ace`,
    colour: "bg-[#007f87]/90",
    offset: "md:mt-10",
  },
  {
    title: "Secondary School",
    description:
      "A Christ-centred education that deepens knowledge, develops character and prepares learners for life beyond school.",
    image: "/learning/secondary.jpg",
    href: `${schoolUrl}/acdemics/ace`,
    colour: "bg-[#2460c9]/90",
    offset: "md:mt-20",
  },
] as const;

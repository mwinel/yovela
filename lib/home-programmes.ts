import { programmeColours } from "./programme-colours";

export const homeLearningProgrammes = [
  {
    title: "Early Years",
    description:
      "A nurturing start where play, curiosity and faith help young children discover the joy of learning.",
    image: "/learning/early-years.jpg",
    href: "/learning",
    colour: programmeColours.earlyYears.background,
    offset: "",
  },
  {
    title: "Primary School",
    description:
      "Personalised learning builds strong foundations, growing independence and confidence at every step.",
    image: "/learning/primary.jpg",
    href: "/learning",
    colour: programmeColours.primary.background,
    offset: "md:mt-10",
  },
  {
    title: "Secondary School",
    description:
      "A Christ-centred education that deepens knowledge, develops character and prepares learners for life beyond school.",
    image: "/learning/secondary.jpg",
    href: "/learning",
    colour: programmeColours.secondary.background,
    offset: "md:mt-20",
  },
] as const;

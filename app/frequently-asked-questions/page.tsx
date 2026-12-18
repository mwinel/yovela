import type { Metadata } from "next";
import Link from "next/link";
import SectionTitle from "../../components/ui/section-title";

const pageTitle = "ACE Curriculum & Admissions FAQs | Yovela Kampala";
const pageDescription =
  "Explore ACE curriculum and admissions FAQs at Yovela International Christian School in Kampala, Uganda, including school entry, grades and qualifications.";
const pagePath = "/frequently-asked-questions";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pagePath },
  openGraph: {
    type: "website",
    locale: "en_UG",
    url: pagePath,
    siteName: "Yovela International Christian School",
    title: pageTitle,
    description: pageDescription,
    images: [{
      url: "/hero/placeholder.jpg",
      width: 1200,
      height: 630,
      alt: "Yovela International Christian School students in Kampala, Uganda",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/hero/placeholder.jpg"],
  },
};

const gradeComparisons = [
  ["Kindergarten", "Preschool (4 years)", "Baby Class"],
  ["Kindergarten", "ABCs (5 years)", "Top Class"],
  ["Primary", "Grade One", "Primary One"],
  ["Primary", "Grade Two", "Primary Two"],
  ["Primary", "Grade Three", "Primary Three"],
  ["Primary", "Grade Four", "Primary Four"],
  ["Primary", "Grade Five", "Primary Six to Seven"],
  ["Senior (O Level)", "Grade Six", "Senior One"],
  ["Senior (O Level)", "Grade Seven", "Senior Two"],
  ["Senior (O Level)", "Grade Eight", "Senior Three"],
  ["Senior (O Level)", "Grade Nine", "Senior Four"],
  ["Senior (A Level)", "Grade Ten", "Senior Five"],
  ["Senior (A Level)", "Grade Eleven and Twelve", "Senior Six"],
] as const;

function GradeComparisonTable() {
  return (
    <div className="overflow-x-auto" role="region" aria-label="ACE and national curriculum grade comparison" tabIndex={0}>
      <table className="w-full min-w-[560px] border-collapse text-left text-base">
        <caption className="sr-only">ACE grades compared with the national curriculum</caption>
        <thead className="bg-[#1d5147] text-white">
          <tr>
            {["Level", "ACE curriculum", "National curriculum"].map((heading) => (
              <th key={heading} scope="col" className="px-4 py-4 font-semibold">{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#dce5e0]">
          {gradeComparisons.map(([level, ace, national]) => (
            <tr key={ace} className="even:bg-[#f3f6f3]">
              <td className="px-4 py-4">{level}</td>
              <th scope="row" className="px-4 py-4 font-semibold">{ace}</th>
              <td className="px-4 py-4">{national}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const questions = [
  {
    question: "What is the ACE curriculum?",
    answer: (
      <>
        <p>
          The A.C.E. (Accelerated Christian Education) curriculum is a self-paced,
          mastery-based educational system that emphasises individualised
          learning. It integrates academics with biblical values, focusing on
          character development, goal setting, and critical thinking.
        </p>
        <p>
          Students work through self-instructional PACEs (Packets of Accelerated
          Christian Education) across core subjects like mathematics, natural
          sciences, social studies and language arts, allowing them to progress
          at their own speed. ACE promotes both academic achievement and spiritual
          growth.
        </p>
      </>
    ),
  },
  {
    question: "Why choose the ACE curriculum?",
    answer: (
      <>
        <p>
          <strong>An individualised programme.</strong> ACE offers an individualised
          programme where a child learns at a level determined by a diagnostic
          test. This assessment evaluates a student’s academic level, identifies
          learning gaps, and determines the appropriate starting point within
          the ACE curriculum. The child can move to the next level once they
          master the concepts, allowing continuous personalised progression.
        </p>
        <p>
          <strong>Scripture throughout.</strong> Scripture is embedded into the
          entire curriculum, with biblical principles integrated into every
          subject and reinforced through daily school programmes like devotions,
          creating a holistic education that nurtures both academic growth and
          spiritual development.
        </p>
        <p>
          <strong>Character building.</strong> Character building is integrated
          throughout the entire curriculum, with over 60 traits like
          responsibility, kindness, punctuality, gratitude, courage, obedience,
          and forgiveness, helping children develop strong, positive character
          as they grow.
        </p>
      </>
    ),
  },
  {
    question: "How many grades are there in ACE?",
    answer: (
      <p>
        ACE starts children at four years old in preschool, even if they have no
        prior school experience. At five, they move to the ABCs programme,
        followed by Grade 1, progressing through a total of 13 grades from
        preschool to Grade 12, after which they can proceed to university.
      </p>
    ),
  },
  {
    question: "How do ACE grades compare with the national curriculum?",
    answer: <GradeComparisonTable />,
  },
  {
    question: "Does ACE give more attention to Christian studies than to academics?",
    answer: (
      <p>
        No. ACE is a complete curriculum that covers the core subjects, including
        mathematics, English, social studies, science and literature, just like
        any other curriculum. What is different is its approach, which integrates
        a biblical worldview into the education process.
      </p>
    ),
  },
];

const startingQuestions = [
  {
    question: "At what age should a child begin school in an ACE school?",
    answer: <p>Four years is the recommended age, even when a child has never been in school.</p>,
  },
  {
    question: "What are the teaching criteria in elementary classes for beginners, such as four-year-olds, since the curriculum is based on individualised learning?",
    answer: (
      <>
        <p>
          The learning process combines teacher-led instruction with
          individualised learning for beginners like four-year-olds. Teachers
          play a vital role in introducing foundational concepts such as reading,
          writing, numbers, and basic biblical principles through structured
          lessons, interactive activities, and guided practice.
        </p>
        <p>
          This approach helps young children build the skills and confidence
          needed before transitioning to a more self-directed, individualised
          learning style. Teachers provide close supervision, hands-on
          activities, and group learning experiences to ensure each child is
          well-prepared for independent learning as they advance.
        </p>
      </>
    ),
  },
  {
    question: "What is conferencing, and why does it matter?",
    answer: (
      <p>
        The essence of conferencing lies in the opportunity it provides for
        parents to speak directly with teachers and learn about their child’s
        progress, behaviour at school, involvement in different activities, and
        areas of interest. It also helps build a strong relationship between the
        teacher and the parent, which in turn enhances the child’s performance.
      </p>
    ),
  },
  {
    question: "Do you have extracurricular activities?",
    answer: (
      <>
        <p>
          Yes, we offer a wide range of extracurricular activities. The ACE
          curriculum is designed to balance academics and extracurricular
          involvement, with academic learning taking place primarily in the
          morning hours, while the afternoons are dedicated to various
          extracurricular activities. This approach ensures students develop not
          only academically but also physically, socially, and creatively.
        </p>
        <p>
          In addition to regular school-based activities, ACE schools participate
          in the annual ACE convention, where students engage in over 50
          different games and activities, including sports, music, arts, and
          drama, fostering well-rounded development.
        </p>
      </>
    ),
  },
];

const qualificationQuestions = [
  {
    question: "Is ACE recognised in Uganda?",
    answer: (
      <>
        <p>Yes. ACE is recognised by:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>The Ministry of Education</li>
          <li>The National Curriculum Development Centre</li>
          <li>The Uganda National Examinations Board (UNEB)</li>
        </ul>
      </>
    ),
  },
  {
    question: "Does ACE have academic qualifications?",
    answer: (
      <>
        <p>
          Yes. ACE offers academic qualifications through the International
          Certificate of Christian Education (ICCE), which provides different
          levels of certification so that students’ achievements are recognised
          globally. The certificates are:
        </p>
        <ul className="list-disc space-y-3 pl-6">
          <li>
            <strong>Foundation Certificate:</strong> for students completing
            their elementary studies, laying the groundwork for further education.
          </li>
          <li>
            <strong>General Certificate:</strong> equivalent to the O-Level
            certificate, awarded to students who have completed Grade 9.
          </li>
          <li>
            <strong>Intermediate Certificate:</strong> recognised as an advanced
            secondary education level, preparing students for higher studies.
          </li>
          <li>
            <strong>Advanced Certificate:</strong> equivalent to the A-Level
            certificate, awarded to students who have completed Grade 12.
            Students use it to join universities around the world for further
            studies in their chosen careers.
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "How many years of study would a student take to graduate from the ACE curriculum on average before going to university?",
    answer: <p>13 (thirteen) years.</p>,
  },
  {
    question: "What is the International Computer Digital Literacy (ICDL)?",
    answer: (
      <>
        <p>
          ICDL is a globally recognised certification that assesses and certifies
          essential computer skills. By enrolling our students in this
          programme, we aim to ensure they develop a strong foundation in digital
          literacy, which is crucial in today’s technology-driven world.
        </p>
        <p>
          The ICDL covers a range of topics, including computer essentials,
          online essentials, online collaboration/internet usage, word
          processing, spreadsheets, presentations, and cyber security. These
          skills are not only important for academic success but are also vital
          for their future careers.
        </p>
        <p>
          Students are required to complete seven modules before they are
          awarded the General Certificate (O Level).
        </p>
        <p>
          Students who are interested in furthering their computer studies can
          choose Advanced ICDL as an elective in Grade 10, which includes three
          modules.
        </p>
      </>
    ),
  },
  {
    question: "What subject choices can determine the child’s career?",
    answer: (
      <>
        <p>
          In ACE, subject choices play a significant role in shaping a child’s
          career path by allowing them to focus on areas of interest and
          strength. Our core subjects like Maths, English, Science, and Social
          Studies provide a strong academic foundation, while elective subjects
          picked when a student has started PACE 1085 (Grade 8), such as Business,
          Arts, Technology (Computer Studies ICDL), and Biblical Studies, enable
          students to explore potential career fields.
        </p>
        <p>
          By selecting subjects aligned with their skills and interests,
          students can tailor their learning to prepare for specific career
          paths, whether in fields like engineering, medicine, teaching, or
          ministry, or another field of interest.
        </p>
      </>
    ),
  },
];

const faqSections = [
  { id: "ace-faq-title", title: "About the ACE curriculum", questions },
  { id: "starting-faq-title", title: "Starting at YICS", questions: startingQuestions },
  { id: "qualifications-faq-title", title: "Recognition and qualifications", questions: qualificationQuestions },
];

export default function FrequentlyAskedQuestionsPage() {
  return (
    <main className="pt-40 text-[#231f20] sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#faq-content">Skip to content</a>
      <div id="faq-content" className="px-6 pb-16 sm:px-12 sm:pb-24 lg:px-20">
        <h1 className="text-[clamp(2rem,4vw,3.5rem)]! leading-[1.08]! not-italic!">
          Frequently asked questions
        </h1>
        <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#52605b]">
          Find answers about the ACE curriculum, starting school, and
          qualifications at Yovela International Christian School in Kampala,
          Uganda. Explore our{" "}
          <Link href="/learning" className="font-semibold text-[#267764] underline underline-offset-4">learning programmes</Link>
          {" "}or learn more about{" "}
          <Link href="/admissions" className="font-semibold text-[#267764] underline underline-offset-4">admissions</Link>.
        </p>
        {faqSections.map(({ id, title, questions: sectionQuestions }) => (
        <section key={id} aria-labelledby={id} className="mt-12 sm:mt-16">
          <SectionTitle id={id} className="border-b-2 border-[#267764] pb-6 text-2xl! text-[#267764] sm:text-3xl! lg:text-3xl!">
            {title}
          </SectionTitle>
          <div className="divide-y divide-[#dce5e0] border-b border-[#dce5e0]">
            {sectionQuestions.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex min-h-24 cursor-pointer list-none items-center justify-between gap-6 px-2 py-6 hover:text-[#267764] sm:px-5 sm:py-8 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base leading-snug font-bold sm:text-xl">{question}</h3>
                  <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-[#267764]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 12h16" />
                    <path d="M12 4v16" className="group-open:hidden" />
                  </svg>
                </summary>
                <div className="min-w-0 space-y-5 px-2 pb-8 text-base leading-relaxed sm:px-5">
                  {answer}
                </div>
              </details>
            ))}
          </div>
        </section>
        ))}
        <p className="mt-12 text-base leading-relaxed">
          Can’t find your question?{" "}
          <Link href="/contact-us" className="font-bold text-[#267764] underline underline-offset-4 hover:text-[#174c3f]">
            Contact admissions
          </Link>.
        </p>
      </div>
    </main>
  );
}

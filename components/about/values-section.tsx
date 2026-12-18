import SectionTitle from "../ui/section-title";

const values = [
  "Christ-centred",
  "Excellence",
  "Leadership",
  "Integrity",
  "Discipleship",
  "Innovation",
] as const;

const culturePrinciples = [
  "Teaching the truth found in God’s Word",
  "Intentional discipleship",
  "Academic excellence",
  "Servant leadership",
] as const;

const studentQualities = [
  "Loving",
  "Excellent",
  "Accountable",
  "Daring",
  "Eloquent",
  "Responsible",
  "Safe in God’s Love",
  "Holistic",
  "Innovative",
  "Purpose Driven",
] as const;

export default function ValuesSection() {
  return (
    <>
      <section
        aria-labelledby="values-title"
        className="bg-white px-6 py-16 text-[#231f20] sm:px-12 sm:py-24 lg:px-20"
      >
        <SectionTitle id="values-title" className="text-[#267764]">
          Our values
        </SectionTitle>
        <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 md:gap-x-12">
          {values.map((value, index) => (
            <li key={value} className="border-b border-[#dce5e0] pb-6">
              <span className="mb-3 block text-sm font-semibold text-[#267764]" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-lg font-semibold sm:text-2xl">{value}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="education-philosophy-title"
        className="bg-[#f3f6f3] px-6 py-16 text-[#231f20] sm:px-12 sm:py-24 lg:px-20"
      >
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <SectionTitle id="education-philosophy-title" className="text-[#267764]">
              Our education philosophy
            </SectionTitle>
            <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
          </div>
          <div className="max-w-3xl space-y-6 text-lg leading-relaxed">
            <p>
              We believe that every child is unique with vast potential and
              develops at a unique, individual pace based upon his or her
              developmental level, learning patterns, motivation, and academic
              potential.
            </p>
            <p>
              We therefore partner with Christian families to create an
              environment for biblical discipleship and academic and
              co-curricular excellence guided by Christian principles.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="culture-principles-title"
        className="bg-white px-6 py-16 text-[#231f20] sm:px-12 sm:py-24 lg:px-20"
      >
        <SectionTitle id="culture-principles-title" className="text-[#267764]">
          Our culture principles
        </SectionTitle>
        <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
        <ol className="mt-10 divide-y divide-[#dce5e0]">
          {culturePrinciples.map((principle, index) => (
            <li key={principle} className="flex items-baseline gap-5 py-6 sm:gap-8">
              <span className="shrink-0 text-sm font-semibold text-[#267764]" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-xl font-semibold sm:text-2xl">{principle}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="student-profile-title"
        className="bg-[#f3f6f3] px-6 py-16 text-[#231f20] sm:px-12 sm:py-24 lg:px-20"
      >
        <SectionTitle id="student-profile-title" className="text-[#267764]">
          Our student profile
        </SectionTitle>
        <p className="mt-4 text-lg">Growing into transformational leaders</p>
        <div className="mt-5 h-1 w-10 bg-[#f9a72b]" aria-hidden="true" />
        <ol className="mt-10 divide-y divide-[#dce5e0]">
          {studentQualities.map((quality) => (
            <li key={quality} className="flex items-baseline gap-5 py-6 sm:gap-8">
              <span className="shrink-0 text-sm font-semibold text-[#267764]" aria-hidden="true">
                {quality[0]}
              </span>
              <p className="text-xl font-semibold sm:text-2xl">{quality}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

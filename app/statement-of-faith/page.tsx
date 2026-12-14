import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "../../components/ui/section-title";
import vine from "../../public/faith/vine.png";
import trinity from "../../public/faith/trinity.png";
import salvation from "../../public/faith/salvation.png";

export const metadata: Metadata = {
  title: "Statement of Faith | Yovela International Christian School",
  alternates: { canonical: "/statement-of-faith" },
  description:
    "The Christian beliefs that guide life and learning at Yovela: our connection to Christ, the Trinity, and salvation through Jesus Christ.",
};

const beliefs = [
  {
    id: "vine-and-branches",
    background: "bg-[#f2f8f4]",
    title: "The Vine and the Branches",
    image: vine,
    alt: "A grapevine with branches and fruit",
    content:
      "At Yovela International Christian School, we believe in the intimate connection between Christ, the Vine, and us, the branches (John 15:5). We are committed to fostering a community where students understand their reliance on Christ for spiritual growth and fruitful living. We aim to cultivate an environment that nurtures spiritual development alongside academic excellence, enabling students to bear fruit that glorifies God.",
  },
  {
    id: "trinity",
    background: "bg-[#f1f6fb]",
    title: "The Trinity",
    image: trinity,
    alt: "Three wooden crosses draped with white cloth",
    content:
      "We affirm the doctrine of the Trinity: one God in three persons—Father, Son, and Holy Spirit. This foundational belief guides our understanding of God's nature and our relationship with Him. We strive to create a learning environment where students understand the profound love and unity within the Godhead.",
  },
];

export default function StatementOfFaithPage() {
  return (
    <main className="pt-40 sm:pt-48 lg:pt-52">
      <a className="skip-link" href="#faith-content">
        Skip to content
      </a>
      <section
        id="faith-content"
        aria-labelledby="faith-title"
        className="grid items-center gap-10 px-6 pb-16 sm:gap-12 sm:px-12 sm:pb-24 lg:grid-cols-2 lg:gap-16 lg:px-20"
      >
        <div>
          <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-[#267764] uppercase">
            Our Christian foundation
          </p>
          <h1
            id="faith-title"
            className="text-[clamp(2.75rem,5vw,4.5rem)]! leading-[1.08]! not-italic!"
          >
            Statement of <span className="text-[#267764]!">Faith</span>
          </h1>
          <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#52605b] sm:text-xl">
            Our faith in Jesus Christ shapes our community, our teaching, and
            the way we nurture every child.
          </p>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden border-[8px] border-white bg-[#eef4f1] shadow-[0_18px_45px_rgb(0_0_0_/_12%)] sm:border-[12px] lg:border-[14px]">
          <Image
            src="/faith/statement-of-faith.png"
            alt="An open Bible and a wooden cross in warm morning light"
            fill
            preload
            sizes="(max-width: 639px) calc(100vw - 60px), (max-width: 1023px) calc(100vw - 120px), calc(50vw - 126px)"
            className="object-cover"
          />
        </div>
      </section>

      {beliefs.map(({ id, title, image, alt, content, background }, index) => (
        <section
          key={id}
          aria-labelledby={`${id}-title`}
          className={`grid items-center gap-10 border-t border-[#231f20]/10 px-6 py-16 sm:gap-12 sm:px-12 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-20 ${background}`}
        >
          <div
            className={`relative mx-auto aspect-square w-full max-w-[28rem] overflow-hidden border-[8px] border-white bg-[#eef4f1] shadow-[0_18px_45px_rgb(0_0_0_/_12%)] sm:border-[12px] lg:border-[14px] ${index === 1 ? "lg:order-2" : ""}`}
          >
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 495px) calc(100vw - 48px), 448px"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
            <p className="mt-6 text-lg leading-relaxed text-[#52605b] sm:text-xl">
              {content}
            </p>
          </div>
        </section>
      ))}

      <section
        aria-labelledby="salvation-title"
        className="grid items-center gap-10 border-t border-[#231f20]/10 bg-[#fff9ef] px-6 py-16 sm:gap-12 sm:px-12 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-20"
      >
        <div className="relative mx-auto aspect-square w-full max-w-[28rem] overflow-hidden border-[8px] border-white bg-[#eef4f1] shadow-[0_18px_45px_rgb(0_0_0_/_12%)] sm:border-[12px] lg:border-[14px]">
          <Image
            src={salvation}
            alt="An empty tomb with folded linen, looking out toward a cross at sunrise, symbolizing salvation through Jesus Christ"
            fill
            sizes="(max-width: 495px) calc(100vw - 48px), 448px"
            className="object-cover"
          />
        </div>
        <div>
          <SectionTitle id="salvation-title">
            The sinful nature &amp; Salvation
          </SectionTitle>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-[#52605b] sm:text-xl">
            <p>
              We acknowledge the reality of the sinful nature and its separation
              from God. However, we also believe in the transformative power of
              salvation through Jesus Christ. At Yovela, we aim to guide
              students in understanding this fundamental truth, fostering an
              environment where they can experience and embrace God&apos;s grace
              and redemptive love.
            </p>
            <p>
              Our educational approach integrates this belief into our
              curriculum, encouraging students to live lives that reflect their
              understanding of salvation and embody the values of Christian
              faith.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

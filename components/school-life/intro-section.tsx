import Image from "next/image";

export default function IntroSection() {
  return (
    <section
      id="school-life-content"
      aria-labelledby="school-life-title"
      className="grid items-center gap-10 px-6 pb-16 sm:gap-12 sm:px-12 sm:pb-24 lg:grid-cols-2 lg:gap-16 lg:px-20"
    >
      <div>
        <p className="mb-5 text-sm font-semibold tracking-[0.16em] text-[#267764] uppercase">
          School Life at Yovela
        </p>
        <h1
          id="school-life-title"
          className="text-[clamp(2.75rem,5vw,4.5rem)]! leading-[1.08]! not-italic!"
        >
          Space to discover.
          <br />
          <span className="text-[#267764]!">Room to belong.</span>
        </h1>
        <div className="mt-7 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
        <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#52605b] sm:text-xl">
          Friendships, new interests, and shared experiences help children
          discover their talents and grow together in faith and confidence.
        </p>
      </div>
      <div className="relative aspect-[3/2] overflow-hidden border-[8px] border-white bg-[#eef4f1] shadow-[0_18px_45px_rgb(0_0_0_/_12%)] sm:border-[12px] lg:border-[14px]">
        <Image
          src="/hero/placeholder.jpg"
          alt="Yovela students smiling together in their green school uniforms"
          fill
          preload
          sizes="(max-width: 639px) calc(100vw - 60px), (max-width: 1023px) calc(100vw - 120px), calc(50vw - 126px)"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/10"
        />
      </div>
    </section>
  );
}

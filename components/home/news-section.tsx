"use client";

import Image from "next/image";
import ActionLink from "../ui/action-link";
import CarouselControls from "../ui/carousel-controls";
import { motion, useReducedMotion } from "motion/react";
import SectionTitle from "../ui/section-title";
import { useRef, useState } from "react";
import { schoolUrl } from "../../lib/navigation";

type NewsItem = {
  title: string;
  description: string;
  imageSrc: string;
  href: string;
};

type NewsSectionProps = {
  items: readonly NewsItem[];
};

export default function NewsSection({ items }: NewsSectionProps) {
  const reducedMotion = useReducedMotion();
  const carousel = useRef<HTMLDivElement>(null);
  const [feature, setFeature] = useState<"news" | "connect">("news");

  function scrollCards(direction: number) {
    const container = carousel.current;
    const card = container?.firstElementChild;
    if (!container || !card) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    container.scrollBy({
      left: direction * (card.getBoundingClientRect().width + 24),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <section
      aria-labelledby={
        items.length > 0 ? "school-news-title" : "newsletter-title"
      }
      className="relative isolate overflow-hidden bg-[#202625] p-6 text-white sm:p-12 lg:p-20"
    >
      <Image
        src="/school-life-placeholder.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover grayscale"
      />
      <div
        className="absolute inset-0 -z-10 bg-[#151b19]/90"
        aria-hidden="true"
      />

      <div className="w-full">
        {items.length > 0 && (
          <div className="mb-8 flex items-end justify-between gap-5 lg:mb-12">
            <SectionTitle id="school-news-title">
              <span className="text-[#f9a72b]">Yovela</span> news
            </SectionTitle>
            <CarouselControls
              label="News card controls"
              previousLabel="Previous news cards"
              nextLabel="Next news cards"
              onPrevious={() => scrollCards(-1)}
              onNext={() => scrollCards(1)}
              controlsId="school-news-cards"
            />
          </div>
        )}

        {items.length === 0 ? (
          <motion.div
            className="mx-auto flex max-w-3xl flex-col items-center py-12 text-center sm:py-16"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.55, ease: "easeOut" }}
          >
            <Image
              src="/yovela-logo.svg"
              alt=""
              width={88}
              height={94}
              className="mb-6 h-24 w-auto bg-white p-2"
            />
            <h2
              id="newsletter-title"
              className="text-3xl leading-tight font-bold sm:text-4xl"
            >
              Stay in the loop
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              Sign up for our newsletter and be the first to hear what’s
              happening at Yovela International Christian School.
            </p>
            <form
              className="mt-8 grid w-full max-w-2xl gap-5 text-left sm:grid-cols-2"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="flex flex-col gap-2 font-semibold">
                First name
                <input
                  autoComplete="given-name"
                  className="min-h-14 border border-white/40 bg-black/20 px-4 font-normal text-white placeholder:text-white/60 focus:border-[#f9a72b] focus:outline-none"
                  name="firstName"
                  placeholder="First name"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 font-semibold">
                Last name
                <input
                  autoComplete="family-name"
                  className="min-h-14 border border-white/40 bg-black/20 px-4 font-normal text-white placeholder:text-white/60 focus:border-[#f9a72b] focus:outline-none"
                  name="lastName"
                  placeholder="Last name"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 font-semibold sm:col-span-2">
                Email address
                <input
                  autoComplete="email"
                  className="min-h-14 border border-white/40 bg-black/20 px-4 font-normal text-white placeholder:text-white/60 focus:border-[#f9a72b] focus:outline-none"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </label>
              <button
                className="min-h-16 cursor-not-allowed bg-[#f9a72b]/60 px-7 py-4 text-base font-bold text-black/70 sm:col-span-2"
                disabled
                type="submit"
              >
                Sign-up coming soon
              </button>
            </form>
          </motion.div>
        ) : (
          <div
            ref={carousel}
            id="school-news-cards"
            role="region"
            aria-label="School news cards"
            tabIndex={0}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-5 [scrollbar-color:rgb(35_31_32_/_20%)_transparent]"
          >
            {items.map(({ title, description, imageSrc, href }, index) => (
              <motion.article
                key={href}
                className="group w-[85%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : (index % 3) * 0.12,
                  ease: "easeOut",
                }}
              >
                <div
                  className={`relative flex min-h-96 flex-col justify-end overflow-hidden border-b-4 bg-[#293833] p-6 transition-[border-width] duration-300 group-hover:border-b-8 group-focus-within:border-b-8 ${index % 2 === 0 ? "border-[#f9a72b]" : "border-[#38a48e]"}`}
                >
                  <Image
                    src={imageSrc}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 400px"
                    className="z-0 object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-focus-within:scale-110"
                  />
                  <div
                    className="absolute inset-0 z-10 bg-linear-to-t from-black/95 via-black/50 to-black/10"
                    aria-hidden="true"
                  />
                  <div className="relative z-20 transition-transform duration-300 ease-out group-hover:-translate-y-2 group-focus-within:-translate-y-2">
                    <h3 className="text-2xl leading-tight font-bold uppercase">
                      <a href={href}>{title}</a>
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-white/85">
                      {description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}

            <div className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
              <div className="min-h-96 bg-linear-to-br from-[#267764] to-[#38a48e]">
                <div className="grid grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={feature === "news"}
                    onClick={() => setFeature("news")}
                    className={`px-3 py-5 text-sm font-bold uppercase ${feature === "news" ? "bg-[#f9a72b] text-black" : "bg-black/15 text-white"}`}
                  >
                    Yovela news
                  </button>
                  <button
                    type="button"
                    aria-pressed={feature === "connect"}
                    onClick={() => setFeature("connect")}
                    className={`px-3 py-5 text-sm font-bold uppercase ${feature === "connect" ? "bg-[#f9a72b] text-black" : "bg-black/15 text-white"}`}
                  >
                    Get social
                  </button>
                </div>
                <div
                  className="flex min-h-80 flex-col items-center justify-center gap-5 p-8 text-center"
                  aria-live="polite"
                >
                  <Image
                    src="/yovela-logo.svg"
                    alt="Yovela school logo"
                    width={88}
                    height={94}
                    className="h-24 w-auto bg-white p-2"
                  />
                  <h3 className="text-2xl leading-tight font-bold">
                    {feature === "news"
                      ? "Discover life at Yovela"
                      : "Let’s connect"}
                  </h3>
                  <ActionLink
                    href={
                      feature === "news"
                        ? `${schoolUrl}/schoollife/conventions`
                        : "#footer-connect"
                    }
                  >
                    {feature === "news" ? "More school news" : "Get in touch"}
                  </ActionLink>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

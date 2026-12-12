"use client";

import Image from "next/image";
import ActionLink from "../ui/action-link";
import CarouselControls from "../ui/carousel-controls";
import SectionTitle from "../ui/section-title";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { schoolUrl } from "../../lib/navigation";

const backgrounds = [
  "/difference/yovela-difference-1.jpg",
  "/difference/yovela-difference-2.jpg",
  "/difference/yovela-difference-3.jpg",
];
const facts = [
  {
    value: "1–18",
    label: "A learning journey from early years to secondary",
    icon: "learning",
    colour: "from-[#8b49b0] to-[#56316e]",
  },
  {
    value: "1:1",
    label: "Personalised teaching for each child’s pace",
    icon: "community",
    colour: "from-[#2865cf] to-[#173f85]",
  },
  {
    value: "ACE",
    label: "An internationally recognised Christian curriculum",
    icon: "world",
    colour: "from-[#00858d] to-[#07575c]",
  },
] as const;

function FactIcon({ name }: { name: (typeof facts)[number]["icon"] }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "learning" && (
        <>
          <path d="M5 12c7-3 13-2 19 2 6-4 12-5 19-2v26c-7-3-13-2-19 2-6-4-12-5-19-2ZM24 14v26M10 19c3-1 6 0 9 1M10 25c3-1 6 0 9 1M29 20c3-1 6-2 9-1M29 26c3-1 6-2 9-1" />
        </>
      )}
      {name === "community" && (
        <>
          <circle cx="24" cy="15" r="6" />
          <circle cx="9" cy="20" r="4" />
          <circle cx="39" cy="20" r="4" />
          <path d="M14 40V31a10 10 0 0 1 20 0v9ZM3 37v-7a6 6 0 0 1 10-4M45 37v-7a6 6 0 0 0-10-4" />
        </>
      )}
      {name === "world" && (
        <>
          <circle cx="24" cy="24" r="19" />
          <ellipse cx="24" cy="24" rx="9" ry="19" />
          <path d="M5 24h38M9 13h30M9 35h30" />
        </>
      )}
    </svg>
  );
}

export default function DifferenceSection() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const reducedMotion = useReducedMotion();
  const [activeImage, setActiveImage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reducedMotion || !inView) return;
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % backgrounds.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, inView]);

  function changeImage(direction: number) {
    setActiveImage(
      (current) =>
        (current + direction + backgrounds.length) % backgrounds.length,
    );
  }

  return (
    <section
      ref={section}
      aria-labelledby="difference-title"
      aria-roledescription="slideshow"
      className="relative isolate overflow-hidden bg-[#202625] p-6 text-white sm:p-12 lg:p-20"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={backgrounds[activeImage]}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
        >
          <Image
            src={backgrounds[activeImage]}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-black/35 via-black/45 to-black/70"
        aria-hidden="true"
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: reducedMotion ? 0 : 0.55, ease: "easeOut" }}
      >
        <SectionTitle id="difference-title" className="mb-8 lg:mb-10">
          The <span className="text-[#f9a72b]">Yovela</span> Difference
        </SectionTitle>
      </motion.div>

      <div className="-ml-6 grid sm:-ml-12 lg:-ml-20 lg:grid-cols-[3fr_2fr]">
        <dl className="grid sm:grid-cols-3">
          {facts.map(({ value, label, icon, colour }, index) => (
            <motion.div
              key={value}
              initial={reducedMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : index * 0.12,
                ease: "easeOut",
              }}
              className={`relative isolate flex min-h-72 flex-col overflow-hidden bg-linear-to-b ${colour} p-7 lg:min-h-[420px] lg:p-8`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 -z-10 size-36 bg-black/5 [clip-path:polygon(0_0,100%_0,100%_100%)]"
              />
              <span className="mb-12 self-end">
                <FactIcon name={icon} />
              </span>
              <dt className="order-2 mt-3 text-lg leading-snug lg:text-xl">
                {label}
              </dt>
              <dd className="order-1 text-5xl leading-none font-extrabold tracking-tight lg:text-6xl">
                {value}
              </dd>
              <div aria-hidden="true" className="order-3 mt-auto pt-12">
                <div className="h-px bg-white/30">
                  <div className="ml-auto h-1 w-1/5 -translate-y-px bg-white/70" />
                </div>
              </div>
            </motion.div>
          ))}
        </dl>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: "easeOut" }}
          className="flex min-h-36 flex-col justify-end lg:min-h-0"
        >
          <div className="flex items-center justify-end gap-5 pr-0">
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              disabled={Boolean(reducedMotion)}
              aria-label={
                paused || reducedMotion
                  ? "Play background slideshow"
                  : "Pause background slideshow"
              }
              aria-pressed={paused || Boolean(reducedMotion)}
              className="flex size-11 items-center justify-center rounded-full bg-white text-black hover:bg-[#f9a72b] disabled:opacity-50"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="currentColor"
                aria-hidden="true"
              >
                {paused || reducedMotion ? (
                  <path d="m8 4 13 8-13 8Z" />
                ) : (
                  <path d="M6 4h4v16H6ZM14 4h4v16h-4Z" />
                )}
              </svg>
            </button>
            <ActionLink href={`${schoolUrl}/ourschool/aboutus`}>
              More facts
            </ActionLink>
          </div>
          <div className="flex items-center bg-[#202625]">
            <CarouselControls
              label="Background slideshow controls"
              previousLabel="Previous background photo"
              nextLabel="Next background photo"
              onPrevious={() => changeImage(-1)}
              onNext={() => changeImage(1)}
            />
            <p
              className="flex h-12 min-w-20 items-center justify-center bg-[#202625] px-5 text-sm text-white/70 sm:h-14"
              aria-live={paused || reducedMotion ? "polite" : "off"}
            >
              {activeImage + 1} / {backgrounds.length}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

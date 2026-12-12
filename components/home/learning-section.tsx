"use client";

import Image from "next/image";
import SectionTitle from "../ui/section-title";
import { motion, useReducedMotion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { schoolUrl } from "../../lib/navigation";
import { homeLearningProgrammes } from "../../lib/home-programmes";

const hoverQuery = "(min-width: 768px) and (hover: hover)";

function subscribeHoverPreference(onChange: () => void) {
  const query = window.matchMedia(hoverQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getHoverPreference() {
  return window.matchMedia(hoverQuery).matches;
}

function getServerHoverPreference() {
  return false;
}

function ProgrammeCard({
  programme,
  index,
  canHover,
}: {
  programme: (typeof homeLearningProgrammes)[number];
  index: number;
  canHover: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const expanded = !canHover || hovered || focused;
  const { title, description, image, href, colour, offset } = programme;

  return (
    <motion.a
      href={href}
      aria-label={title}
      className={`block border-[10px] border-white bg-white shadow-[0_18px_45px_rgb(0_0_0_/_12%)] lg:border-[12px] ${offset}`}
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: reducedMotion ? 0 : 0.6,
        delay: reducedMotion ? 0 : index * 0.12,
        ease: "easeOut",
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#267764]">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 768px) 90vw, 30vw"
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 to-transparent"
          aria-hidden="true"
        />
        <div className={`absolute inset-x-0 bottom-0 p-6 text-white ${colour}`}>
          <h3 className="text-2xl leading-tight font-bold lg:text-3xl">
            {title}
          </h3>
          <motion.div
            className="overflow-hidden"
            initial={false}
            animate={{
              height: expanded ? "auto" : 0,
              opacity: expanded ? 1 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
              ease: "easeInOut",
            }}
            aria-hidden={!expanded}
          >
            <motion.div
              className="pt-5"
              initial={false}
              animate={{ y: expanded ? 0 : 8 }}
              transition={{
                duration: reducedMotion ? 0 : 0.3,
                ease: "easeOut",
              }}
            >
              <p className="text-base leading-relaxed">{description}</p>
              <span className="mt-5 flex items-center justify-end gap-2 text-sm font-bold">
                Explore
                <svg
                  viewBox="0 0 24 24"
                  className="size-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 5 7 7-7 7M13 5l7 7-7 7" />
                </svg>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.a>
  );
}

export default function LearningSection() {
  const canHover = useSyncExternalStore(
    subscribeHoverPreference,
    getHoverPreference,
    getServerHoverPreference,
  );

  return (
    <section
      aria-labelledby="learning-title"
      className="relative isolate overflow-hidden border-t-4 border-[#f9a72b] bg-[#f7f7f7] p-6 text-[#171b1a] sm:p-12 lg:p-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 bottom-10 -left-16 -z-10 hidden w-72 opacity-[0.04] grayscale md:block lg:w-96"
      >
        <Image
          src="/yovela-logo.svg"
          alt=""
          fill
          sizes="384px"
          className="object-contain"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute top-7 right-6 flex h-1.5 w-24 sm:right-12 lg:right-20"
      >
        <span className="w-1/2 bg-[#267764]" />
        <span className="w-1/2 bg-[#55c9a7]" />
      </div>

      <div className="ml-auto max-w-4xl text-left md:text-right">
        <SectionTitle id="learning-title">
          How we <span className="text-[#267764]">learn</span>
        </SectionTitle>
        <p className="mt-5 text-base leading-relaxed sm:mt-6 sm:text-lg lg:text-xl lg:leading-[1.65]">
          At Yovela International Christian School, learning nurtures the whole
          child — mind, character and faith. Our{" "}
          <a
            href={`${schoolUrl}/ourschool/aboutus`}
            className="text-[#267764] underline decoration-2 underline-offset-8 hover:text-[#174c3f]"
          >
            Christ-centred approach
          </a>{" "}
          gives every student the space and support to grow at their own pace.
          Through the{" "}
          <a
            href={`${schoolUrl}/acdemics/ace`}
            className="text-[#267764] underline decoration-2 underline-offset-8 hover:text-[#174c3f]"
          >
            ACE curriculum
          </a>
          , personalised teaching and hands-on experiences, children build
          knowledge, develop independence and discover their God-given talents.
          We prepare our learners to approach the future with confidence,
          compassion and purpose.
        </p>
      </div>
      <div
        className="mt-14 grid items-start gap-8 md:mt-20 md:grid-cols-3 lg:gap-10"
        aria-label="Learning stages"
      >
        {homeLearningProgrammes.map((programme, index) => (
          <ProgrammeCard
            key={programme.title}
            programme={programme}
            index={index}
            canHover={canHover}
          />
        ))}
      </div>
    </section>
  );
}

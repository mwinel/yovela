"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type HomeHeroProps = {
  heading: ReactNode;
  imageSrc: string;
  label: string;
  videoSrc?: string;
  contentId?: string;
};

export default function HomeHero({
  heading,
  imageSrc,
  label,
  videoSrc,
  contentId = "hero-content",
}: HomeHeroProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [failedVideoSrc, setFailedVideoSrc] = useState<string>();
  const reducedMotion = useReducedMotion();
  const hasVideo = Boolean(videoSrc) && failedVideoSrc !== videoSrc;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setPaused(preference.matches);
      if (preference.matches) video.current?.pause();
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <section
      className={`hero p-6 pt-[calc(1.5rem+140px)]! sm:p-12 sm:pt-[calc(3rem+140px)]! lg:p-20 lg:pt-[calc(5rem+140px)]! isolate bg-linear-to-b from-[#38a48e] via-[#299780] to-[#49b79a] ${paused ? "is-paused" : ""}`}
      aria-label={label}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/activity-doodles.svg')] bg-size-[100%_auto] bg-top bg-no-repeat opacity-20 mask-[linear-gradient(to_bottom,transparent_8%,black_35%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 bottom-5 -z-10 h-20 w-28 bg-[url('/trumpet-doodle.svg')] bg-contain bg-center bg-no-repeat opacity-35 min-[901px]:right-10 min-[901px]:bottom-8 min-[901px]:h-28 min-[901px]:w-36"
      />
      <motion.div
        className="hero-media"
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.8, ease: "easeOut" }}
      >
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="(max-width: 900px) 100vw, 58vw"
          className="hero-photo"
        />
        {hasVideo && (
          <video
            ref={video}
            className="hero-video"
            src={videoSrc}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
            onError={() => setFailedVideoSrc(videoSrc)}
          />
        )}
      </motion.div>

      <motion.div
        id={contentId}
        className="hero-content min-[901px]:px-8! min-[901px]:bg-[#f9a72b] min-[901px]:text-[#231f20]"
        initial={reducedMotion ? false : { opacity: 0, x: 48, y: 18 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.7,
          delay: reducedMotion ? 0 : 0.2,
          ease: "easeOut",
        }}
      >
        <h1 className="font-extrabold! tracking-tight! min-[901px]:text-[clamp(48px,5.4vw,96px)]!">
          {heading}
        </h1>
      </motion.div>
    </section>
  );
}

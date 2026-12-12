"use client";

import Image from "next/image";
import ActionButton from "../ui/action-button";
import CarouselControls from "../ui/carousel-controls";
import PhotoGalleryDialog from "../ui/photo-gallery-dialog";
import SectionTitle from "../ui/section-title";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

type CampusPhoto = {
  src: string;
  alt: string;
};

type CampusSectionProps = {
  photos: readonly CampusPhoto[];
};

const placements = [
  "col-span-2 md:col-span-5 md:col-start-1 md:row-start-1",
  "col-start-1 row-start-2 md:col-span-3 md:col-start-6 md:row-start-1",
  "col-start-2 row-start-2 md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1",
  "col-start-2 row-start-3 md:col-span-5 md:col-start-4 md:row-start-2",
];

export default function CampusSection({ photos }: CampusSectionProps) {
  const [offset, setOffset] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  function changePhotos(direction: number) {
    setOffset(
      (current) => (current + direction + photos.length) % photos.length,
    );
  }

  if (photos.length === 0) return null;

  return (
    <section
      aria-labelledby="campus-title"
      className="relative isolate overflow-hidden bg-[#202625] p-6 text-white sm:p-12 lg:p-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/campus/outdoors.jpg')] bg-cover bg-center opacity-[0.07] grayscale"
      />
      <div className="w-full">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: "easeOut" }}
        >
          <SectionTitle id="campus-title" className="mb-8 lg:mb-12">
            <span className="text-[#f9a72b]">Our</span> campus
          </SectionTitle>
        </motion.div>

        <div
          id="campus-gallery"
          role="group"
          aria-label="Campus photo gallery"
          className="relative grid grid-cols-2 auto-rows-[200px] md:h-[clamp(440px,48vw,660px)] md:grid-cols-12 md:grid-rows-2 md:auto-rows-auto"
        >
          {placements.map((placement, index) => {
            const photo = photos[(offset + index) % photos.length];
            return (
              <motion.div
                key={index}
                className={`relative overflow-hidden ${placement}`}
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.55,
                  delay: reducedMotion ? 0 : index * 0.1,
                  ease: "easeOut",
                }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={photo.src}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.45,
                      ease: "easeInOut",
                    }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={
                        index === 2
                          ? "(max-width: 768px) 45vw, 36vw"
                          : "(max-width: 768px) 90vw, 45vw"
                      }
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black/30"
                />
              </motion.div>
            );
          })}

          <motion.div
            className="relative col-start-1 row-start-3 flex items-center justify-center bg-linear-to-br from-[#7b3e9f] to-[#a17be0] p-8 md:col-span-3 md:row-start-2"
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              delay: reducedMotion ? 0 : placements.length * 0.1,
              ease: "easeOut",
            }}
          >
            <Image
              src="/yovela-logo.svg"
              alt="Yovela International Christian School"
              width={112}
              height={120}
              className="h-auto w-24 bg-white p-2 lg:w-28"
            />
            <CarouselControls
              label="Campus photo controls"
              previousLabel="Previous campus photos"
              nextLabel="Next campus photos"
              onPrevious={() => changePhotos(-1)}
              onNext={() => changePhotos(1)}
              variant="white"
              controlsId="campus-gallery"
              disabled={photos.length < 2}
              className="absolute right-0 bottom-0 z-10"
            />
          </motion.div>
          <motion.div
            className="absolute right-0 bottom-0 z-10"
            initial={reducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              delay: reducedMotion ? 0 : 0.25,
              ease: "easeOut",
            }}
          >
            <ActionButton
              onClick={() => setGalleryOpen(true)}
              aria-haspopup="dialog"
            >
              Explore Yovela
            </ActionButton>
          </motion.div>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Gallery view {offset + 1} of {photos.length}
        </p>
      </div>
      <PhotoGalleryDialog
        images={photos}
        title="Explore Yovela"
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
      />
    </section>
  );
}

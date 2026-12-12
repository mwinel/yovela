"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import CarouselControls from "./carousel-controls";

export type GalleryImage = {
  src: string;
  alt: string;
};

type PhotoGalleryDialogProps = {
  images: readonly GalleryImage[];
  title: string;
  open: boolean;
  onClose: () => void;
};

export default function PhotoGalleryDialog({
  images,
  title,
  open,
  onClose,
}: PhotoGalleryDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const id = useId();
  const reducedMotion = useReducedMotion();
  const titleId = `${id}-title`;
  const imageId = `${id}-image`;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function changeImage(direction: number) {
    setActiveIndex(
      (current) => (current + direction + images.length) % images.length,
    );
  }

  if (images.length === 0) return null;

  const activeImage = images[activeIndex % images.length];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          changeImage(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          changeImage(1);
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90vh] w-[min(96vw,1200px)] max-w-none overflow-visible border-0 bg-transparent p-0 text-white backdrop:bg-black/90"
    >
      <div className="relative flex max-h-[90vh] flex-col bg-[#202625] p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-6">
          <h2 id={titleId} className="text-xl font-bold sm:text-2xl">
            {title}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close gallery"
            className="flex size-11 shrink-0 items-center justify-center bg-white text-2xl text-black hover:bg-[#f9a72b]"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        <div id={imageId} className="relative h-[min(65vh,760px)] shrink-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeImage.src}
              className="absolute inset-0"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(max-width: 1200px) 96vw, 1200px"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="text-sm" aria-live="polite" aria-atomic="true">
            Photo {(activeIndex % images.length) + 1} of {images.length}
          </p>
          <CarouselControls
            label={`${title} gallery controls`}
            previousLabel="Previous photo"
            nextLabel="Next photo"
            onPrevious={() => changeImage(-1)}
            onNext={() => changeImage(1)}
            variant="gold"
            controlsId={imageId}
            disabled={images.length < 2}
          />
        </div>
      </div>
    </dialog>
  );
}

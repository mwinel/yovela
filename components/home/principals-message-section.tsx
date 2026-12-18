"use client";

import { useRef } from "react";
import Image from "next/image";
import SectionTitle from "../ui/section-title";
import { actionLinkClassName } from "../ui/action-link";

const principalName = "Peace A. Nyakuni";
const message = [
  "It is with great joy that I welcome you to Yovela International Christian School. We are truly glad to have you here, whether it is your very first time or returning as a cherished member of our school family.",
  "At Yovela, guided by our motto, “Raising excellent leaders,” we believe that every child is uniquely created by God with immense potential, purpose, and talent. Serving students from Early Years through Grade 12, our mission is to provide an exceptional educational service rooted firmly in Biblical values based on the Accelerated Christian Education (A.C.E.) Curriculum. Through individualised self-paced learning and mastery-based academics, we empower each learner to progress at their own pace while developing self-discipline, critical thinking, and strong character.",
  "As a Christian school, our commitment is to partner with families to provide a conducive environment for scripturally-based discipleship through excellence in spiritual, academic, social and physical development from a Biblical worldview. Alongside the educational mandate with our strong discipleship culture, we embrace the rich diversity that emanates from the different cultures and backgrounds of our students and families. This socio-educational blend, grounded in discipleship, enriches our campus and prepares our young people to thrive as responsible leaders, empathetic citizens in an interconnected world.",
  "Education is a journey best walked together, and it is our strong belief that a little one shall become a thousand and a small one a strong nation, and the Lord will hasten it in its time (Isaiah 60:22). Therefore, we consider it a blessing to partner with you in shaping your child’s future.",
  "I warmly invite you to visit our campus, meet our amazing team, and experience firsthand the warmth and purpose that makes Yovela International Christian School so special.",
  "May God bless you and your family as you begin this exciting chapter with us.",
] as const;

export default function PrincipalsMessageSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  function openMessage() {
    dialogRef.current?.showModal();
    if (messageRef.current) messageRef.current.scrollTop = 0;
  }

  return (
    <section
      aria-labelledby="principals-message-title"
      className="bg-[#f3f6f3] px-6 py-16 text-[#231f20] sm:px-12 sm:py-24 lg:px-20"
    >
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <figure className="mx-auto w-full max-w-sm border border-[#dce5e0] bg-white p-3 md:mx-0">
          <div className="relative aspect-[7/8] overflow-hidden bg-[#e1eee8]">
            <Image
              src="/home/principal-pr-peace-a-nyakuni.jpg"
              alt="Peace A. Nyakuni, Principal of Yovela International Christian School"
              fill
              sizes="(max-width: 767px) 90vw, 33vw"
              className="object-cover object-top"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black/10" />
          </div>
          <figcaption className="pt-5 text-center">
            <p className="text-xl font-bold">{principalName}</p>
            <p className="mt-1 text-base text-[#52605b]">Principal</p>
          </figcaption>
        </figure>
        <div>
          <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-[#267764] uppercase">A warm welcome</p>
          <SectionTitle id="principals-message-title" className="text-[#267764]">Our principal’s message</SectionTitle>
          <div className="mt-6 h-1 w-14 bg-[#f9a72b]" aria-hidden="true" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{message[0]}</p>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-controls="principals-message-dialog"
            onClick={openMessage}
            className={`${actionLinkClassName} mt-8`}
          >
            Read more <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <dialog
        id="principals-message-dialog"
        ref={dialogRef}
        aria-labelledby="principals-message-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="fixed inset-0 m-auto max-h-[90svh] w-[min(92vw,850px)] max-w-none overflow-hidden border-0 bg-white p-0 text-[#231f20] backdrop:bg-black/60"
      >
        <div className="flex max-h-[90svh] flex-col">
          <div className="flex shrink-0 items-center justify-between gap-6 border-b border-[#dce5e0] px-6 py-5 sm:px-10">
            <h2 id="principals-message-dialog-title" className="text-xl font-bold text-[#267764] sm:text-2xl">Our principal’s message</h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close principal’s message"
              className="flex size-11 shrink-0 items-center justify-center bg-[#f3f6f3] text-2xl hover:bg-[#f9a72b]"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div ref={messageRef} className="min-h-0 space-y-5 overflow-y-auto overscroll-contain px-6 py-6 text-base leading-relaxed sm:px-10 sm:py-8">
            <p className="font-semibold">Dear Parents, Students, and Friends,</p>
            {message.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p>
              <span className="mb-3 block">Warm regards,</span>
              <strong>{principalName}</strong><br />
              <strong>Principal, Yovela International Christian School</strong>
            </p>
          </div>
        </div>
      </dialog>
    </section>
  );
}

import SectionTitle from "../ui/section-title";
import { schoolContact } from "../../lib/contact";

export default function MapSection() {
  return (
    <section
      aria-labelledby="contact-map-title"
      className="px-6 pb-16 sm:px-12 sm:pb-24 lg:px-20"
    >
      <div className="mb-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <SectionTitle id="contact-map-title">Find Yovela</SectionTitle>
          <p className="mt-4 text-lg leading-relaxed text-[#52605b]">
            {schoolContact.streetAddress}
          </p>
        </div>
        <a
          href={schoolContact.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-lg font-semibold text-[#267764] underline underline-offset-4 hover:text-[#231f20]"
        >
          Open in Google Maps <span aria-hidden="true">↗</span>
        </a>
      </div>
      <iframe
        title="Yovela location at Plot 1064, Block 184 Nsasa, Kira Municipality"
        src={schoolContact.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-[360px] w-full border-0 bg-[#f3f6f3] sm:h-[480px] lg:h-[560px]"
      />
    </section>
  );
}

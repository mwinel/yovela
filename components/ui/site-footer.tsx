import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import ActionLink from "./action-link";
import { navigationLinks } from "../../lib/navigation";
import { schoolContact } from "../../lib/contact";

type SocialLink = {
  platform: "Facebook" | "X" | "Instagram" | "TikTok" | "LinkedIn";
  href?: string;
};

type SiteFooterProps = {
  socialLinks?: readonly SocialLink[];
};

const defaultSocialLinks: readonly SocialLink[] = [
  { platform: "Facebook", href: "https://www.facebook.com/share/19w85GdZak/?mibextid=wwXIfr" },
  { platform: "X", href: "https://x.com/yics_ug" },
  { platform: "Instagram", href: "https://www.instagram.com/yics_ac_ug/" },
  { platform: "TikTok", href: "https://tiktok.com/@yics_ug" },
];
const socialStyles = {
  Facebook: "bg-[#1877f2]/15 text-[#1877f2]",
  X: "bg-[#231f20]/10 text-[#231f20]",
  Instagram: "bg-[#833ab4]/15 text-[#833ab4]",
  TikTok: "bg-[#231f20]/10 text-[#231f20]",
  LinkedIn: "bg-[#0a66c2]/15 text-[#0a66c2]",
};

function SocialIcon({ platform }: Pick<SocialLink, "platform">) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="currentColor"
      aria-hidden="true"
    >
      {platform === "Facebook" && (
        <path d="M14 22v-9h3l.5-4H14V7c0-1.1.3-2 2-2h2V1.5c-.4-.1-1.7-.2-3-.2-3 0-5 1.8-5 5.2V9H7v4h3v9Z" />
      )}
      {platform === "X" && (
        <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l8.2-9.4L.8 2h6.4l5.5 7.8ZM17.8 20h1.8L6.2 4H4.3Z" />
      )}
      {platform === "Instagram" && (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </g>
      )}
      {platform === "LinkedIn" && (
        <path d="M3 8h4v13H3Zm2-6a2.3 2.3 0 1 1 0 4.6A2.3 2.3 0 0 1 5 2Zm5 6h4v1.8c.6-1.2 2-2.1 3.8-2.1 4 0 4.2 2.6 4.2 6V21h-4v-6.5c0-1.6 0-3.5-2-3.5s-2 1.7-2 3.4V21h-4Z" />
      )}
      {platform === "TikTok" && (
        <path d="M16.7 1h-3.6v14.4a3 3 0 1 1-2.6-3V8.8a6.6 6.6 0 1 0 6.2 6.6V8.1a8.8 8.8 0 0 0 5.1 1.6V6.1A5.1 5.1 0 0 1 16.7 1Z" />
      )}
    </svg>
  );
}
const links = [
  ...navigationLinks.flatMap(([label, path]) => [
    { label, href: path },
    ...(path === "/about-us"
      ? [{ label: "Statement of Faith", href: "/statement-of-faith" }]
      : []),
  ]),
  { label: "FAQs", href: "/frequently-asked-questions" },
  { label: "News", href: "/news" },
  { label: "Map & Directions", href: schoolContact.mapUrl },
];

function DoubleChevron({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8 5 7 7-7 7M15 5l7 7-7 7" />
    </svg>
  );
}

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function SiteFooter({
  socialLinks = defaultSocialLinks,
}: SiteFooterProps) {
  return (
    <footer className="relative bg-[#eff6f7] p-6 text-[#171b1a] sm:p-12 lg:p-20">
      <Image
        src="/yovela-logo.svg"
        alt="Yovela school logo"
        width={96}
        height={102}
        className="mb-10 h-24 w-auto object-contain lg:mb-12 lg:h-28"
      />

      <div className="grid gap-12 pr-8 md:grid-cols-2 lg:grid-cols-[1.8fr_0.9fr_1fr] lg:gap-16">
        <div>
          <h2 className="max-w-md text-2xl leading-tight font-bold lg:text-3xl">
            Yovela International Christian School
          </h2>
          <address className="mt-5 space-y-4 text-lg leading-relaxed not-italic">
            <p>{schoolContact.streetAddress}</p>
            <p>{schoolContact.postalAddress}</p>
            <p>
              Tel:{" "}
              {schoolContact.phoneNumbers.map(({ label, href }, index) => (
                <span key={href} className="inline-block">
                  {index > 0 && <span className="mx-2">/</span>}
                  <a href={href} className="underline-offset-4 hover:underline">
                    {label}
                  </a>
                </span>
              ))}
            </p>
            <div className="flex flex-col items-start gap-2">
              {schoolContact.officeEmails.map((email) => (
                <a
                  key={email}
                  className="break-all text-[#0a66c2]! underline-offset-4 hover:underline"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              ))}
            </div>
          </address>
          <ActionLink
            href={schoolContact.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8"
          >
            Visit Yovela
          </ActionLink>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-2xl font-bold lg:text-3xl">Links</h2>
          <ul className="mt-5 space-y-3 text-lg">
            {links.map(({ label, href }) => (
              <li key={label}>
                {href.startsWith("/") ? (
                  <Link
                    className="underline-offset-4 hover:underline"
                    href={href}
                  >
                    {label}
                  </Link>
                ) : (
                  <a
                    className="underline-offset-4 hover:underline"
                    href={href}
                    target={href === schoolContact.mapUrl ? "_blank" : undefined}
                    rel={href === schoolContact.mapUrl ? "noopener noreferrer" : undefined}
                  >
                    {label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 id="footer-connect" className="text-2xl font-bold lg:text-3xl">
            Connect
          </h2>
          {socialLinks.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3" aria-label="Social media">
              {socialLinks.map(({ platform, href }) => {
                const className = `inline-flex size-12 items-center justify-center rounded-full ${socialStyles[platform]}`;
                return (
                  <li key={platform}>
                    {href ? (
                      <a
                        href={href}
                        aria-label={platform}
                        className={className}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <SocialIcon platform={platform} />
                      </a>
                    ) : (
                      <span
                        role="img"
                        aria-label={platform}
                        className={className}
                      >
                        <SocialIcon platform={platform} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          <p className="mt-5 max-w-xs text-lg leading-relaxed">
            We’d love to welcome your family to our community.
          </p>
          <a
            href={`mailto:${schoolContact.email}`}
            className="mt-5 inline-flex items-center gap-3 font-semibold underline-offset-4 hover:underline"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-[#38a48e]/15 text-[#267764]">
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            Email us
          </a>
        </div>
      </div>

      <a
        href="#page-top"
        className="absolute top-6 right-3 flex flex-col items-center gap-4 text-[#52605b] sm:top-12 sm:right-5 lg:top-20"
        aria-label="Back to top"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-[#38a48e] text-white hover:bg-[#267764] sm:size-12">
          <DoubleChevron className="size-5 -rotate-90" />
        </span>
        <span className="text-xs font-bold tracking-wide [writing-mode:vertical-rl]">
          BACK TO TOP
        </span>
      </a>

      <nav aria-label="Website policies" className="mt-16 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#52605b] lg:mt-24">
        <Link href="/privacy-policy" className="underline-offset-4 hover:underline">Privacy Policy</Link>
        <Link href="/terms" className="underline-offset-4 hover:underline">Terms of Use</Link>
        <Link href="/cookie-policy" className="underline-offset-4 hover:underline">Cookie Policy</Link>
      </nav>
      <p className="mt-6 text-sm leading-relaxed text-[#52605b]">
        © {await getCurrentYear()} Yovela International Christian School. All
        rights reserved.
      </p>
    </footer>
  );
}

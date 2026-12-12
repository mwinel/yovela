export type UtilityRailLink = {
  label: string;
  href: string;
  tone: "news" | "parent" | "apply";
};

const toneStyles = {
  news: "bg-[#f9a72b] text-[#231f20]",
  parent: "bg-[#c62828] text-white",
  apply: "bg-[#7b1fa2] text-white",
} as const;

export default function UtilityRail({
  links,
}: {
  links: readonly UtilityRailLink[];
}) {
  if (links.length === 0) return null;

  return (
    <nav
      className="fixed top-[calc(18%+72px)] right-0 z-[60] flex flex-col max-[900px]:top-[232px] max-[600px]:top-auto max-[600px]:right-0 max-[600px]:bottom-0 max-[600px]:left-0 max-[600px]:flex-row"
      aria-label="Quick links"
    >
      {links.map(({ label, href, tone }) => (
        <a
          key={href}
          className={`flex h-[90px] w-11 items-center justify-center [writing-mode:vertical-rl] text-[13px] font-bold uppercase tracking-[0.08em] transition-[filter] hover:brightness-[1.12] focus-visible:z-10 focus-visible:outline-4 focus-visible:outline-white focus-visible:outline-offset-[-4px] max-[600px]:h-10 max-[600px]:w-auto max-[600px]:flex-1 max-[600px]:[writing-mode:horizontal-tb] max-[600px]:text-[11px] ${toneStyles[tone]}`}
          href={href}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

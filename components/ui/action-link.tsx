import type { ComponentProps } from "react";

export const actionLinkClassName =
  "inline-flex min-h-16 items-center justify-center gap-3 bg-[#f9a72b] px-7 py-4 text-base font-bold text-black! hover:bg-[#ffc455]";

export default function ActionLink({
  children,
  className = "",
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      {...props}
      className={`${actionLinkClassName} ${className}`}
    >
      {children}
      <svg
        viewBox="0 0 24 24"
        className="size-5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m5 5 7 7-7 7M13 5l7 7-7 7" />
      </svg>
    </a>
  );
}

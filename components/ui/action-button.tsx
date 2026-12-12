import type { ComponentProps } from "react";
import { actionLinkClassName } from "./action-link";

export default function ActionButton({
  children,
  className = "",
  type = "button",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      {...props}
      type={type}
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
    </button>
  );
}

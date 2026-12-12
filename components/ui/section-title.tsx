import type { ComponentProps } from "react";

export default function SectionTitle({ className = "", ...props }: ComponentProps<"h2">) {
  return (
    <h2
      {...props}
      className={`text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl ${className}`}
    />
  );
}

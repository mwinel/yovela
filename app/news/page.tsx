import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News | Yovela International Christian School",
  alternates: { canonical: "/news" },
  description:
    "Stay tuned for the latest news from Yovela International Christian School.",
};

export default function NewsPage() {
  return (
    <main className="min-h-[70svh] px-6 pt-40 pb-20 sm:px-12 lg:px-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">News</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#52605b]">
        Stay tuned, we are bringing you some news soon.
      </p>
    </main>
  );
}

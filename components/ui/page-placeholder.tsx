export default function PagePlaceholder({ title }: { title: string }) {
  return (
    <main className="min-h-[70svh] px-6 pt-40 pb-20 sm:px-12 lg:px-20">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#52605b]">
        More information about {title.toLowerCase()} is coming soon.
      </p>
    </main>
  );
}

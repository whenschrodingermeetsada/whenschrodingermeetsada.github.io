import SectionHeader from "@/components/SectionHeader";

type Share = { title: string; detail: string; tag: string };

export default function Sharing({ shares }: { shares: Share[] }) {
  return (
    <section id="sharing" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <SectionHeader eyebrow="Sharing tools & hints" title="Things I built, tried, or bookmarked" />
      <div className="grid gap-4 lg:grid-cols-3">
        {shares.map((item, i) => (
          <article key={item.title} className="comic-card relative overflow-hidden p-6">
            <div className="absolute right-4 top-3 text-5xl font-black text-brand/10">0{i + 1}</div>
            <span className="rounded-full border border-black px-3 py-1 text-xs font-black">{item.tag}</span>
            <h3 className="mt-6 text-2xl font-black">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-black/70">{item.detail}</p>
            <a href="#" className="mt-7 inline-block font-black text-brand">Open it →</a>
          </article>
        ))}
      </div>
    </section>
  );
}

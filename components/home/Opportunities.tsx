import SectionHeader from "@/components/SectionHeader";

type Opportunity = { name: string; type: string; detail: string; badge: string };

export default function Opportunities({ opportunities }: { opportunities: Opportunity[] }) {
  return (
    <section id="opportunities" className="border-y-2 border-black bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <SectionHeader eyebrow="Worth your time" title="Opportunities" />
        <p className="mb-7 max-w-3xl text-black/70">Free programs, apprenticeships, fellowships, returnships, and learning opportunities I think are worth knowing about—curated, not dumped into a giant list.</p>
        <div className="grid gap-4 md:grid-cols-3">
          {opportunities.map((o) => (
            <article key={o.name} className="comic-card p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-black uppercase tracking-wider text-black/50">{o.type}</span>
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-black text-brand">{o.badge}</span>
              </div>
              <h3 className="mt-5 text-2xl font-black">{o.name}</h3>
              <p className="mt-2 text-sm leading-6 text-black/70">{o.detail}</p>
              <a href="#" className="mt-6 inline-block text-sm font-black text-brand">Why it may be worth it →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Header from "@/components/Header";
import SectionHeader from "@/components/SectionHeader";
import { notes, opportunities, shares } from "@/data/site";

export default function Home() {
  return (
    <main id="top">
      <Header />

      <section className="mx-auto max-w-7xl px-4 pt-6 md:px-8 md:pt-10">
        <div className="overflow-hidden rounded-[30px] border-2 border-black bg-white shadow-comic">
          <Image src="/brand-hero.png" alt="When Schrödinger Meets Ada brand illustration: a surprised cat coding at a desktop computer beside a rubber duck." width={1672} height={941} priority className="h-auto w-full" />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#notes" className="rounded-full border-2 border-black bg-brand px-6 py-3 font-black text-white shadow-[4px_4px_0_#111]">Start reading →</a>
          <a href="#about" className="rounded-full border-2 border-black bg-white px-6 py-3 font-black">Why this exists</a>
        </div>
      </section>

      <section id="notes" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <SectionHeader eyebrow="Latest notes" title="Things I’m thinking about" />
        <div className="grid gap-5 md:grid-cols-3">
          {notes.map((note, i) => (
            <article key={note.title} className="comic-card overflow-hidden shadow-soft">
              <div className="flex min-h-40 items-center justify-center border-b-2 border-black bg-mist p-6 text-center font-black text-3xl tracking-widest">
                <span className={i === 1 ? "text-brand" : ""}>{note.doodle}</span>
              </div>
              <div className="p-6">
                <div className="kicker text-brand">{note.category}</div>
                <h3 className="mt-2 text-2xl font-black leading-tight">{note.title}</h3>
                <p className="mt-3 text-sm leading-6 text-black/70">{note.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-xs font-bold"><span>{note.meta}</span><span>Read →</span></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="opportunities" className="border-y-2 border-black bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <SectionHeader eyebrow="Worth your time" title="Opportunities" />
          <p className="mb-7 max-w-3xl text-black/70">Free programs, apprenticeships, fellowships, returnships, and learning opportunities I think are worth knowing about—curated, not dumped into a giant list.</p>
          <div className="grid gap-4 md:grid-cols-3">
            {opportunities.map((o) => (
              <article key={o.name} className="comic-card p-6">
                <div className="flex items-start justify-between gap-4"><span className="text-xs font-black uppercase tracking-wider text-black/50">{o.type}</span><span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-black text-brand">{o.badge}</span></div>
                <h3 className="mt-5 text-2xl font-black">{o.name}</h3>
                <p className="mt-2 text-sm leading-6 text-black/70">{o.detail}</p>
                <a href="#" className="mt-6 inline-block text-sm font-black text-brand">Why it may be worth it →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sharing" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <SectionHeader eyebrow="Sharing tools & hints" title="Things I built, tried, or bookmarked" />
        <div className="grid gap-4 lg:grid-cols-3">
          {shares.map((item, i) => (
            <article key={item.title} className="comic-card relative overflow-hidden p-6">
              <div className="absolute right-4 top-3 text-5xl font-black text-brand/10">0{i+1}</div>
              <span className="rounded-full border border-black px-3 py-1 text-xs font-black">{item.tag}</span>
              <h3 className="mt-6 text-2xl font-black">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-black/70">{item.detail}</p>
              <a href="#" className="mt-7 inline-block font-black text-brand">Open it →</a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 pb-10 md:px-8">
        <div className="grid gap-6 rounded-[30px] border-2 border-black bg-white p-7 shadow-comic md:grid-cols-[1fr_1.5fr] md:p-10">
          <div>
            <div className="kicker text-brand">About</div>
            <h2 className="section-title mt-2">A physicist wandered into software engineering.</h2>
          </div>
          <div className="space-y-4 text-base leading-7 text-black/75">
            <p>This space is part notebook, part experiment, and part conversation. I write about what I’m learning while navigating tech careers, code, interviews, AI, and the occasional rabbit hole.</p>
            <p>The goal is simple: share things that are actually useful, point to good resources even when they’re not mine, and keep the conversation human.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="relative overflow-hidden rounded-[30px] border-2 border-black bg-brand px-6 py-10 text-center text-white shadow-[8px_8px_0_#111] md:px-14 md:py-14">
          <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full border-4 border-white/20" />
          <div className="absolute -bottom-10 right-10 h-32 w-32 rounded-full border-4 border-white/20" />
          <p className="kicker text-white/80">TELL US A REAL STORY</p>
          <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight md:text-5xl">Something worth sharing. Or at least worth laughing about.</h2>
          <p className="mx-auto mt-5 max-w-4xl text-base leading-7 text-white/90 md:text-lg">Tell us a real story—something that happened to you or a friend. Share a lesson that might save someone else from making the same mistake, a moment so awkward it still haunts you, something that made you laugh way too hard, or a wonderfully nerdy fact you’ve been waiting for an excuse to show off in public.</p>
          <a href="mailto:hello@example.com?subject=A%20real%20story" className="mt-8 inline-block rounded-full border-2 border-black bg-white px-7 py-3 font-black text-black shadow-[4px_4px_0_#111]">Send your story →</a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pb-8 pt-3 text-xs font-bold text-black/55 md:flex-row md:items-center md:justify-between md:px-8">
        <span>© 2026 When Schrödinger Meets Ada</span>
        <span>Built with curiosity, code, and a rubber duck.</span>
      </footer>
    </main>
  );
}

import { contactHref } from "@/data/contact";

export default function StoryCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <div className="relative overflow-hidden rounded-[30px] border-2 border-black bg-brand px-6 py-10 text-center text-white shadow-[8px_8px_0_#111] md:px-14 md:py-14">
        <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full border-4 border-white/20" />
        <div className="absolute -bottom-10 right-10 h-32 w-32 rounded-full border-4 border-white/20" />
        <p className="kicker text-white/80">TELL US A REAL STORY</p>
        <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight md:text-5xl">Something worth sharing. Or at least worth laughing about.</h2>
        <p className="mx-auto mt-5 max-w-4xl text-base leading-7 text-white/90 md:text-lg">Tell us a real story—something that happened to you or a friend. Share a lesson that might save someone else from making the same mistake, a moment so awkward it still haunts you, something that made you laugh way too hard, or a wonderfully nerdy fact you’ve been waiting for an excuse to show off in public.</p>
        <a href={`${contactHref}?subject=A%20real%20story`} className="mt-8 inline-block rounded-full border-2 border-black bg-white px-7 py-3 font-black text-black shadow-[4px_4px_0_#111]">Send your story →</a>
      </div>
    </section>
  );
}

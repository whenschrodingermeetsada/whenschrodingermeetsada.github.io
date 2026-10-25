export default function About() {
  return (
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
  );
}

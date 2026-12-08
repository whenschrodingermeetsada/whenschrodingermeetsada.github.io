import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 pb-10 md:px-8">
      <div className="grid gap-6 rounded-[30px] border-2 border-black bg-white p-7 shadow-comic md:grid-cols-[1fr_1.5fr] md:p-10">
        <div>
          <div className="kicker text-brand">About</div>
          <h2 className="section-title mt-2">A physicist wandered into software engineering.</h2>
        </div>
        <div className="space-y-4 text-base leading-7 text-black/75">
          <p>I’m <Link href="/about/" className="font-bold underline underline-offset-4">Regiane Nascimento</Link>, a backend software engineer with several years of experience and a background in physics. I write about what I’m studying and the job-hunting process.</p>
          <p>This site is also a project for my portfolio. I’m building it with Next.js, React, and TypeScript, and using it to practice web development as I add new posts.</p>
        </div>
      </div>
    </section>
  );
}

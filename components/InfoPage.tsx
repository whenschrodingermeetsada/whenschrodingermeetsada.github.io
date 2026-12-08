import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/home/Footer";

export default function InfoPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div id="top" className="min-h-screen">
      <Header home={false} />
      <main className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
        <div className="rounded-[30px] border-2 border-black bg-white p-7 shadow-comic md:p-10">
          <p className="kicker text-brand">When Schrödinger Meets Ada</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-black/75">{intro}</p>
          <div className="mt-10 space-y-8 text-base leading-7 text-black/75 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-neutral-900 [&_p+p]:mt-4 [&_a]:font-bold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

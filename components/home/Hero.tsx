import Image from "next/image";

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      <div className="rounded-[32px] border-2 border-black bg-white p-6 shadow-[10px_10px_0_#08bd35] md:p-10 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="flex justify-center lg:justify-start">
            <Image src="/brand-title.png" alt="When Schrödinger Meets Ada" width={900} height={650} priority className="h-auto w-full max-w-[650px] object-contain" />
          </div>
          <div className="flex justify-center lg:justify-end">
            <Image src="/mascot-cat-duck.png" alt="When Schrödinger Meets Ada cat and rubber duck mascots" width={800} height={800} priority className="h-auto w-full max-w-[520px] object-contain" />
          </div>
        </div>

        <div className="mt-8 max-w-4xl">
          <p className="text-lg leading-relaxed text-neutral-700 md:text-xl">
            A cozy space to talk about all things tech. From career transitions, code, and tools to job interviews, opportunities, and the latest industry hype, you’ll find it all here.
          </p>
          <a href="#notes" className="mt-7 inline-flex items-center rounded-full border-2 border-black bg-[#08bd35] px-7 py-3.5 text-lg font-bold text-white shadow-[5px_5px_0_#111] transition hover:-translate-y-1">
            Start reading →
          </a>
        </div>
      </div>
    </section>
  );
}

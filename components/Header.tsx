import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="When Schrödinger Meets Ada home">
          <Image src="/cat-mark.png" alt="Cat mascot" width={46} height={46} className="h-11 w-11 object-contain" />
          <div className="hidden text-sm font-black leading-4 sm:block">When Schrödinger<br/><span className="text-brand">Meets Ada</span></div>
        </a>
        <nav className="hidden gap-7 text-sm font-bold md:flex">
          <a href="#notes" className="hover:text-brand">Notes</a>
          <a href="#opportunities" className="hover:text-brand">Opportunities</a>
          <a href="#sharing" className="hover:text-brand">Sharing Tools & Hints</a>
          <a href="#about" className="hover:text-brand">About</a>
        </nav>
        <a href="#notes" className="rounded-full border-2 border-black bg-brand px-5 py-2 text-sm font-black text-white shadow-[3px_3px_0_#111] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#111]">Start reading</a>
      </div>
    </header>
  );
}

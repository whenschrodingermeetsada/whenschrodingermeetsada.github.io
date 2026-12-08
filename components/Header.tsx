import Image from "next/image";
import Link from "next/link";

export default function Header({ home = true }: { home?: boolean }) {
  const prefix = home ? "" : "/";

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <Link href={home ? "#top" : "/"} className="flex items-center gap-3" aria-label="When Schrödinger Meets Ada home">
          <Image src="/cat-mark.png" alt="Cat and duck mascots" width={2172} height={724} className="h-16 w-28 shrink-0 object-contain sm:w-36" />
          <div className="hidden text-sm font-black leading-4 sm:block">
            When Schrödinger<br />
            <span className="text-brand">Meets Ada</span>
          </div>
        </Link>

        <nav aria-label="Main" className="hidden flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-bold xl:flex">
          <Link href={`${prefix}#notes`} className="hover:text-brand">Notes</Link>
          <Link href={`${prefix}#opportunities`} className="hover:text-brand">Opportunities</Link>
          <Link href={`${prefix}#sharing`} className="hover:text-brand">Sharing Tools & Hints</Link>
          <Link href="/about/" className="hover:text-brand">About</Link>
          <Link href="/contact/" className="hover:text-brand">Contact</Link>
          <Link href="/privacy-policy/" className="hover:text-brand">Privacy Policy</Link>
        </nav>

        <Link href={`${prefix}#notes`} className="rounded-full border-2 border-black bg-brand px-5 py-2 text-sm font-black text-white shadow-[3px_3px_0_#111] transition hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_#111]">
          Start reading
        </Link>
      </div>
      <nav aria-label="Mobile and tablet" className="flex flex-wrap justify-center gap-x-5 gap-y-3 px-5 pb-3 text-sm font-bold xl:hidden">
        <Link href={`${prefix}#notes`} className="hover:text-brand">Notes</Link>
        <Link href={`${prefix}#opportunities`} className="hover:text-brand">Opportunities</Link>
        <Link href={`${prefix}#sharing`} className="hover:text-brand">Sharing Tools & Hints</Link>
        <Link href="/about/" className="hover:text-brand">About</Link>
        <Link href="/contact/" className="hover:text-brand">Contact</Link>
        <Link href="/privacy-policy/" className="hover:text-brand">Privacy Policy</Link>
      </nav>
    </header>
  );
}

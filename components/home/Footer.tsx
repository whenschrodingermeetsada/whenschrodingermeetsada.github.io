import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pb-8 pt-3 text-xs font-bold text-black/55 md:flex-row md:items-center md:justify-between md:px-8">
      <span>© 2026 When Schrödinger Meets Ada</span>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-3">
        <Link href="/about/" className="hover:text-brand">About</Link>
        <Link href="/contact/" className="hover:text-brand">Contact</Link>
        <Link href="/privacy-policy/" className="hover:text-brand">Privacy Policy</Link>
      </nav>
      <span>Built with curiosity, code, and a rubber duck.</span>
    </footer>
  );
}

export default function SectionHeader({ eyebrow, title, href = "#" }: { eyebrow: string; title: string; href?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <div className="kicker text-brand">{eyebrow}</div>
        <h2 className="section-title mt-1">{title}</h2>
      </div>
      <a className="hidden text-sm font-black text-brand sm:block link-arrow" href={href}>See all</a>
    </div>
  );
}

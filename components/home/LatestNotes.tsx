import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import type { ArticleMeta } from "@/lib/articles";

export type NoteCardData = Pick<ArticleMeta, "slug" | "category" | "title" | "excerpt" | "readTime" | "doodle"> & {
  published: boolean;
};

export default function LatestNotes({ notes }: { notes: NoteCardData[] }) {
  return (
    <section id="notes" className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <SectionHeader eyebrow="Latest notes" title="Things I’m thinking about" />
      <div className="grid gap-5 md:grid-cols-3">
        {notes.map((note, i) => {
          const card = (
            <article className="comic-card h-full overflow-hidden shadow-soft transition hover:-translate-y-1">
              <div className="flex min-h-40 items-center justify-center border-b-2 border-black bg-mist p-6 text-center font-black text-3xl tracking-widest">
                <span className={i === 1 ? "text-brand" : ""}>{note.doodle}</span>
              </div>
              <div className="p-6">
                <div className="kicker text-brand">{note.category}</div>
                <h3 className="mt-2 text-2xl font-black leading-tight">{note.title}</h3>
                <p className="mt-3 text-sm leading-6 text-black/70">{note.excerpt}</p>
                <div className="mt-6 flex items-center justify-between text-xs font-bold">
                  <span>{note.readTime}</span>
                  <span>{note.published ? "Read →" : "Coming soon"}</span>
                </div>
              </div>
            </article>
          );

          return note.published ? (
            <Link key={note.slug} href={`/articles/${note.slug}`} className="block">{card}</Link>
          ) : (
            <div key={note.slug}>{card}</div>
          );
        })}
      </div>
    </section>
  );
}

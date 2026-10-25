import Header from "@/components/Header";
import Hero from "@/components/home/Hero";
import LatestNotes, { type NoteCardData } from "@/components/home/LatestNotes";
import Opportunities from "@/components/home/Opportunities";
import Sharing from "@/components/home/Sharing";
import About from "@/components/home/About";
import StoryCTA from "@/components/home/StoryCTA";
import Footer from "@/components/home/Footer";
import { notes, opportunities, shares } from "@/data/site";
import { getAllArticles } from "@/lib/articles";

export default function Home() {
  const publishedNotes: NoteCardData[] = getAllArticles().map((article) => ({
    slug: article.slug,
    category: article.category,
    title: article.title,
    excerpt: article.excerpt,
    readTime: article.readTime,
    doodle: article.doodle,
    published: true,
  }));

  const comingSoonNotes: NoteCardData[] = notes.map((note, index) => ({
    slug: `coming-soon-${index + 1}`,
    category: note.category,
    title: note.title,
    excerpt: note.excerpt,
    readTime: note.meta,
    doodle: note.doodle,
    published: false,
  }));

  const homepageNotes = [...publishedNotes, ...comingSoonNotes];

  return (
    <main id="top">
      <Header />
      <Hero />
      <LatestNotes notes={homepageNotes} />
      <Opportunities opportunities={opportunities} />
      <Sharing shares={shares} />
      <About />
      <StoryCTA />
      <Footer />
    </main>
  );
}

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/home/Footer";
import type { Article } from "@/lib/articles";
import MarkdownArticle from "./MarkdownArticle";

export default function ArticlePage({ article }: { article: Article }) {
  return (
    <main id="top" className="min-h-screen bg-white text-neutral-900">
      <Header home={false} />

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-16">
        <div className={`grid items-center gap-10 ${article.heroImage ? "lg:grid-cols-[1.05fr_0.95fr]" : ""}`}>
          <div>
            <div className="mb-5 inline-flex rounded-full border-2 border-black bg-brand px-4 py-1.5 text-sm font-black uppercase tracking-wide text-white">
              {article.category}
            </div>

            <h1 className="max-w-4xl text-4xl font-black leading-[0.98] tracking-tight md:text-6xl lg:text-7xl">
              {article.titleAccent && article.title.endsWith(article.titleAccent) ? (
                <>
                  {article.title.slice(0, -article.titleAccent.length)}{" "}
                  <span className="text-brand">{article.titleAccent}</span>
                </>
              ) : (
                article.title
              )}
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-700 md:text-xl">
              {article.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-600">
              <span className="font-bold text-neutral-900">By {article.author}</span>
              <span>{article.dateLabel ?? article.date}</span>
              <span>{article.readTime}</span>
            </div>
          </div>

          {article.heroImage && (
            <div className="rounded-[28px] border-2 border-black bg-white p-4 shadow-[8px_8px_0_#08bd35]">
              <Image
                src={article.heroImage}
                alt={article.heroAlt ?? article.title}
                width={1100}
                height={900}
                priority
                className="h-auto w-full rounded-[20px] object-contain"
              />
            </div>
          )}
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-5 pb-24 md:px-8">
        <MarkdownArticle content={article.content} />

        <section className="mt-20 rounded-[30px] border-2 border-black bg-neutral-50 p-7 shadow-[8px_8px_0_#08bd35] md:p-10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-brand">Tell us a real story</p>
          <h2 className="mt-3 text-3xl font-black">Something worth sharing. Or at least worth laughing about.</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-700">
            Tell us a real story—something that happened to you or a friend. Share a lesson that might save someone else from making the same mistake, a moment so awkward it still haunts you, something that made you laugh way too hard, or a wonderfully nerdy fact you’ve been waiting for an excuse to show off in public.
          </p>
        </section>
      </article>
      <Footer />
    </main>
  );
}

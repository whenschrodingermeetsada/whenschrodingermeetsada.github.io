import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/article/ArticlePage";
import { getArticleBySlug, getArticleSlugs } from "@/lib/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    authors: [{ name: article.author }],
    title: `${article.title} | When Schrödinger Meets Ada`,
    description: article.excerpt,
  };
}

export default async function ArticleRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  return <ArticlePage article={article} />;
}

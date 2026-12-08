import fs from "node:fs";
import path from "node:path";

export type ArticleMeta = {
  slug: string;
  title: string;
  titleAccent?: string;
  author: string;
  category: string;
  date: string;
  dateLabel?: string;
  excerpt: string;
  readTime: string;
  doodle: string;
  heroImage?: string;
  heroAlt?: string;
};

export type Article = ArticleMeta & {
  content: string;
};

const articlesDirectory = path.join(process.cwd(), "content", "articles");

function parseFrontmatter(source: string) {
  if (!source.startsWith("---")) {
    return { data: {} as Record<string, string>, content: source.trim() };
  }

  const end = source.indexOf("\n---", 3);
  if (end === -1) {
    return { data: {} as Record<string, string>, content: source.trim() };
  }

  const frontmatter = source.slice(4, end).trim();
  const content = source.slice(end + 4).trim();
  const data: Record<string, string> = {};

  for (const line of frontmatter.split("\n")) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    let value = line.slice(colon + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, content };
}

function readArticleFile(fileName: string): Article {
  const slug = fileName.replace(/\.md$/, "");
  const fullPath = path.join(articlesDirectory, fileName);
  const source = fs.readFileSync(fullPath, "utf8");
  const { data, content } = parseFrontmatter(source);

  return {
    slug,
    title: data.title ?? slug,
    titleAccent: data.titleAccent || undefined,
    author: data.author ?? "Regiane Nascimento",
    category: data.category ?? "Notes",
    date: data.date ?? "",
    dateLabel: data.dateLabel || undefined,
    excerpt: data.excerpt ?? "",
    readTime: data.readTime ?? "",
    doodle: data.doodle ?? "NOTE",
    heroImage: data.heroImage || undefined,
    heroAlt: data.heroAlt || undefined,
    content,
  };
}

export function getAllArticles(): ArticleMeta[] {
  if (!fs.existsSync(articlesDirectory)) return [];

  return fs
    .readdirSync(articlesDirectory)
    .filter((file) => file.endsWith(".md"))
    .map(readArticleFile)
    .map(({ content: _content, ...meta }) => meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticleBySlug(slug: string): Article | null {
  const fileName = `${slug}.md`;
  const fullPath = path.join(articlesDirectory, fileName);
  if (!fs.existsSync(fullPath)) return null;
  return readArticleFile(fileName);
}

export function getArticleSlugs(): string[] {
  return getAllArticles().map((article) => article.slug);
}

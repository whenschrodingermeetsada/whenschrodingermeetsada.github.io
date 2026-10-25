import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

function renderInline(text: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**")) {
      tokens.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("*")) {
      tokens.push(<em key={key++}>{token.slice(1, -1)}</em>);
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        if (href.startsWith("/")) {
          tokens.push(
            <Link key={key++} href={href} className="font-bold text-brand underline decoration-2 underline-offset-4">
              {label}
            </Link>,
          );
        } else {
          tokens.push(
            <a key={key++} href={href} target="_blank" rel="noreferrer" className="font-bold text-brand underline decoration-2 underline-offset-4">
              {label}
            </a>,
          );
        }
      }
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) tokens.push(text.slice(lastIndex));
  return tokens;
}

export default function MarkdownArticle({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let listItems: string[] = [];
  let ordered = false;
  let key = 0;

  const flushParagraph = () => {
    if (!paragraph.length) return;
    const text = paragraph.join(" ").trim();
    if (text) {
      blocks.push(
        <p key={key++} className="text-[18px] leading-8 text-neutral-800">
          {renderInline(text)}
        </p>,
      );
    }
    paragraph = [];
  };

  const flushList = () => {
    if (!listItems.length) return;
    const classes = "space-y-2 pl-6 text-[18px] leading-8 text-neutral-800";
    const children = listItems.map((item, index) => <li key={index}>{renderInline(item)}</li>);
    blocks.push(
      ordered ? (
        <ol key={key++} className={`${classes} list-decimal`}>{children}</ol>
      ) : (
        <ul key={key++} className={`${classes} list-disc`}>{children}</ul>
      ),
    );
    listItems = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      flushParagraph();
      flushList();
      const [, alt, src] = imageMatch;
      blocks.push(
        <figure key={key++} className="my-10">
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={800}
            className="h-auto w-full rounded-[24px] border-2 border-black object-contain"
          />
        </figure>,
      );
      continue;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push(
        <h3 key={key++} className="mt-10 text-2xl font-black tracking-tight">
          {renderInline(line.slice(4))}
        </h3>,
      );
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push(
        <h2 key={key++} className="mt-12 border-l-8 border-brand pl-4 text-3xl font-black tracking-tight">
          {renderInline(line.slice(3))}
        </h2>,
      );
      continue;
    }

    if (line.startsWith("> ")) {
      flushParagraph();
      flushList();
      blocks.push(
        <blockquote key={key++} className="my-8 rounded-[24px] border-2 border-black bg-[#f8fff9] p-6 text-xl font-black shadow-[6px_6px_0_#08bd35]">
          {renderInline(line.slice(2))}
        </blockquote>,
      );
      continue;
    }

    const unorderedMatch = line.match(/^[-*] (.+)$/);
    if (unorderedMatch) {
      flushParagraph();
      if (listItems.length && ordered) flushList();
      ordered = false;
      listItems.push(unorderedMatch[1]);
      continue;
    }

    const orderedMatch = line.match(/^\d+\. (.+)$/);
    if (orderedMatch) {
      flushParagraph();
      if (listItems.length && !ordered) flushList();
      ordered = true;
      listItems.push(orderedMatch[1]);
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();

  return <div className="space-y-6">{blocks}</div>;
}

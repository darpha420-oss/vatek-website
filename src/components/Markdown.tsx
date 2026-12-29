import type { ReactNode } from "react";

/** Esquemas de link permitidos no conteúdo Markdown (bloqueia javascript:, data:, etc.). */
function safeHref(href: string): string | null {
  const trimmed = href.trim();
  if (/^(https?:|mailto:)/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) return trimmed;
  return null;
}

function inline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[2] && match[3]) {
      const href = safeHref(match[3]);
      if (href) {
        const external = /^https?:/i.test(href);
        nodes.push(
          <a
            key={key}
            href={href}
            className="underline decoration-2 underline-offset-2 hover:text-[var(--cyan-neo)]"
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {match[2]}
          </a>,
        );
      } else {
        nodes.push(match[2]);
      }
    } else if (match[4]) {
      nodes.push(<strong key={key}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(
        <code key={key} className="bg-secondary px-1 font-mono text-sm">
          {match[5]}
        </code>,
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

/** Minimal, safe Markdown renderer for CMS content (headings, lists, quotes, paragraphs). */
export function Markdown({ content }: { content: string }) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  let paragraph: string[] = [];

  const flushList = () => {
    if (list.length) {
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="my-4 list-disc space-y-1 pl-6">
          {list.map((item, i) => (
            <li key={i}>{inline(item, `li-${blocks.length}-${i}`)}</li>
          ))}
        </ul>,
      );
      list = [];
    }
  };
  const flushParagraph = () => {
    if (paragraph.length) {
      const text = paragraph.join(" ");
      blocks.push(
        <p key={`p-${blocks.length}`} className="my-4 leading-relaxed">
          {inline(text, `p-${blocks.length}`)}
        </p>,
      );
      paragraph = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      flushParagraph();
      continue;
    }
    if (/^[-*]\s+/.test(trimmed)) {
      flushParagraph();
      list.push(trimmed.replace(/^[-*]\s+/, ""));
      continue;
    }
    if (trimmed.startsWith(">")) {
      flushList();
      flushParagraph();
      blocks.push(
        <blockquote key={`q-${blocks.length}`} className="my-4 border-l-4 border-foreground bg-secondary p-3 font-mono text-sm">
          {inline(trimmed.replace(/^>\s?/, ""), `q-${blocks.length}`)}
        </blockquote>,
      );
      continue;
    }
    const heading = /^(#{2,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flushList();
      flushParagraph();
      const level = heading[1].length;
      const text = heading[2];
      blocks.push(
        level === 2 ? (
          <h2 key={`h-${blocks.length}`} className="mt-10 mb-3 font-display text-2xl md:text-3xl">
            {inline(text, `h2-${blocks.length}`)}
          </h2>
        ) : (
          <h3 key={`h-${blocks.length}`} className="mt-6 mb-2 font-display text-xl">
            {inline(text, `h3-${blocks.length}`)}
          </h3>
        ),
      );
      continue;
    }
    const numbered = /^(\d+)\.\s+/.exec(trimmed);
    if (numbered) {
      flushParagraph();
      list.push(trimmed.replace(/^\d+\.\s+/, ""));
      continue;
    }
    paragraph.push(trimmed);
  }
  flushList();
  flushParagraph();

  return <div className="text-foreground">{blocks}</div>;
}

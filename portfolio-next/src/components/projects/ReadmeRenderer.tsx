import React from "react";

interface ReadmeRendererProps {
  markdown: string;
  repoUrl?: string;
  defaultBranch?: string;
}

function resolveUrl(href: string, repoUrl?: string, defaultBranch = "main"): string {
  const trimmed = href.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("#")) return trimmed;
  if (!repoUrl) return "#";
  const clean = trimmed.replace(/^\.\//, "").replace(/^\//, "");
  return `${repoUrl.replace(/\/$/, "")}/blob/${defaultBranch}/${clean}`;
}

function resolveRawImageUrl(src: string, repoUrl?: string, defaultBranch = "main"): string {
  const trimmed = src.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (!repoUrl) return trimmed;
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/i);
  if (!match) return trimmed;
  const [, owner, repo] = match;
  const clean = trimmed.replace(/^\.\//, "").replace(/^\//, "");
  return `https://raw.githubusercontent.com/${owner}/${repo}/${defaultBranch}/${clean}`;
}

function renderInline(
  text: string,
  repoUrl?: string,
  defaultBranch = "main"
): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  // Matches: [![alt](img)](href) | ![alt](src) | [label](href) | `code` | **bold**
  const pattern =
    /(\[!\[[^\]]*\]\([^)]+\)\]\([^)]+\)|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith("[![")) {
      // Badge / linked image — skip noisy shields.io badges or render simple text label
      const inner = token.match(/^\[!\[([^\]]*)\]\(([^)]+)\)\]\(([^)]+)\)$/);
      if (inner) {
        const [, alt, , linkHref] = inner;
        if (alt && !alt.toLowerCase().includes("license")) {
          tokens.push(
            <a
              key={key++}
              href={resolveUrl(linkHref, repoUrl, defaultBranch)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-2.5 py-0.5 mr-1.5 mb-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300 hover:border-[#adc6ff]/40 hover:text-white transition-colors"
            >
              {alt}
            </a>
          );
        }
      }
    } else if (token.startsWith("![")) {
      const imgMatch = token.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        const [, alt, src] = imgMatch;
        if (!src.includes("img.shields.io")) {
          tokens.push(
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={key++}
              src={resolveRawImageUrl(src, repoUrl, defaultBranch)}
              alt={alt || "Project diagram"}
              loading="lazy"
              className="my-4 rounded-xl border border-white/10 max-w-full h-auto bg-black/50"
            />
          );
        }
      }
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const resolved = resolveUrl(href, repoUrl, defaultBranch);
        const isHash = resolved.startsWith("#");
        tokens.push(
          <a
            key={key++}
            href={resolved}
            target={isHash ? undefined : "_blank"}
            rel={isHash ? undefined : "noopener noreferrer"}
            className="text-[#adc6ff] hover:text-white underline decoration-[#adc6ff]/40 underline-offset-4 transition-colors"
          >
            {label}
          </a>
        );
      }
    } else if (token.startsWith("`")) {
      tokens.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 rounded bg-white/[0.07] border border-white/10 font-mono text-[0.85em] text-[#adc6ff]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("**")) {
      tokens.push(
        <strong key={key++} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

function sanitizeRawHtml(markdown: string): string {
  // Strip raw HTML wrapper blocks like <div align="center">, <img .../>, <sub>...</sub> safely,
  // and flatten multi-badge markdown wrappers like [![a](u1) ![b](u2)](outerUrl) into clean badges.
  return markdown
    .replace(
      /\[((?:!\[[^\]]*\]\([^)]+\)\s*)+)\]\(([^)]+)\)/g,
      (_full, badges: string) =>
        badges
          .replace(/!\[([^\]]*)\]\([^)]+\)/g, (_m, alt: string) => (alt ? `\`${alt}\`` : ""))
          .trim()
    )
    .replace(/<div[^>]*>/gi, "")
    .replace(/<\/div>/gi, "")
    .replace(/<sub[^>]*>(.*?)<\/sub>/gi, "$1")
    .replace(/<img[^>]*alt=["']([^"']*)["'][^>]*\/?>/gi, "")
    .replace(/<img[^>]*\/?>/gi, "");
}

export default function ReadmeRenderer({
  markdown,
  repoUrl,
  defaultBranch = "main",
}: ReadmeRendererProps) {
  const cleaned = sanitizeRawHtml(markdown);
  const lines = cleaned.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code blocks
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // Skip closing ```
      blocks.push(
        <div
          key={blockKey++}
          className="my-5 rounded-xl border border-white/10 bg-[#050507] overflow-hidden"
        >
          {lang && (
            <div className="px-4 py-1.5 border-b border-white/10 bg-white/[0.03] text-[10px] font-mono uppercase tracking-widest text-zinc-400">
              {lang}
            </div>
          )}
          <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono text-zinc-200 leading-relaxed">
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={blockKey++} className="my-8 border-white/10" />);
      i++;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = renderInline(headingMatch[2], repoUrl, defaultBranch);
      if (level === 1) {
        blocks.push(
          <h2
            key={blockKey++}
            className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight mt-8 mb-4 pb-2 border-b border-white/10"
          >
            {content}
          </h2>
        );
      } else if (level === 2) {
        blocks.push(
          <h3
            key={blockKey++}
            className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight mt-8 mb-3"
          >
            {content}
          </h3>
        );
      } else {
        blocks.push(
          <h4
            key={blockKey++}
            className="text-base sm:text-lg font-semibold text-[#adc6ff] mt-6 mb-2"
          >
            {content}
          </h4>
        );
      }
      i++;
      continue;
    }

    // Blockquotes
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={blockKey++}
          className="my-5 border-l-2 border-[#adc6ff]/60 pl-4 py-1 text-sm sm:text-base text-zinc-300 bg-white/[0.02] rounded-r-xl"
        >
          {quoteLines.map((ql, idx) => (
            <p key={idx} className="leading-relaxed">
              {renderInline(ql, repoUrl, defaultBranch)}
            </p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Markdown Tables
    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])
    ) {
      const parseCells = (row: string) =>
        row
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());

      const headers = parseCells(lines[i]);
      i += 2; // Skip header + separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseCells(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={blockKey++}
          className="my-6 overflow-x-auto rounded-xl border border-white/10 bg-black/40"
        >
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04]">
                {headers.map((h, idx) => (
                  <th
                    key={idx}
                    scope="col"
                    className="px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#adc6ff] font-semibold"
                  >
                    {renderInline(h, repoUrl, defaultBranch)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/[0.02]">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-zinc-300 leading-relaxed">
                      {renderInline(cell, repoUrl, defaultBranch)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered Lists
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(lines[i].trim().replace(/^[-*+]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={blockKey++}
          className="my-4 list-disc list-outside ml-5 space-y-2 text-sm sm:text-base text-zinc-300 leading-relaxed"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, repoUrl, defaultBranch)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered Lists
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={blockKey++}
          className="my-4 list-decimal list-outside ml-5 space-y-2 text-sm sm:text-base text-zinc-300 leading-relaxed"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, repoUrl, defaultBranch)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph (collect contiguous plain lines)
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^(-{3,}|\*{3,}|_{3,})$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    if (paraLines.length > 0) {
      blocks.push(
        <p key={blockKey++} className="my-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
          {renderInline(paraLines.join(" "), repoUrl, defaultBranch)}
        </p>
      );
    } else {
      i++;
    }
  }

  return <article className="prose-invert max-w-none">{blocks}</article>;
}

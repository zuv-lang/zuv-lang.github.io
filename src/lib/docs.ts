import MarkdownIt from "markdown-it";

export type DocMeta = {
  slug: string;
  title: string;
  description: string;
  group: string;
  order: number;
};

export type Doc = DocMeta & {
  html: string;
  headings: { id: string; text: string; level: number }[];
};

const md = new MarkdownIt({ html: true, linkify: true, typographer: true });

const ZUV_KEYWORDS = [
  "prnt","lg","mut","ret","obj","wh","fr","brk","cont","asc","awt","spn","jn","wrk",
  "imp","frm","if","else","in","main","function","let","return",
];

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function highlight(code: string) {
  const parts = escapeHtml(code).split(/(\/\/[^\n]*|&quot;[^\n]*?&quot;|"[^"\n]*")/g);
  return parts
    .map((part) => {
      if (!part) return "";
      if (part.startsWith("//")) return `<span class="tok-comment">${part}</span>`;
      if (part.startsWith("&quot;") || part.startsWith('"'))
        return `<span class="tok-string">${part}</span>`;
      return part
        .replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>')
        .replace(
          new RegExp(`\\b(${ZUV_KEYWORDS.join("|")})\\b`, "g"),
          '<span class="tok-key">$1</span>',
        )
        .replace(/(-&gt;|&amp;mut|&amp;)/g, '<span class="tok-op">$1</span>');
    })
    .join("");
}

md.options.highlight = (code, lang) =>
  `<pre class="code-block" data-lang="${escapeHtml(lang || "text")}"><code>${
    lang === "text" ? escapeHtml(code) : highlight(code)
  }</code></pre>`;

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function parseFrontmatter(raw: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  const data: Record<string, string> = {};
  if (!match) return { data, body: raw };
  for (const line of (match[1] ?? "").split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    data[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return { data, body: raw.slice(match[0].length) };
}

// Markdown is read from disk at build time (eager glob) — no runtime fetching.
const modules = import.meta.glob("../content/docs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const docs: Doc[] = Object.entries(modules)
  .map(([path, raw]) => {
    const file = path.split("/").pop()!.replace(/\.md$/, "");
    const orderMatch = /^(\d+)-/.exec(file);
    const slug = file.replace(/^\d+-/, "");
    const { data, body } = parseFrontmatter(raw);

    const headings = Array.from(body.matchAll(/^(#{2,3})\s+(.+)$/gm)).map((m) => ({
      level: (m[1] ?? "").length,
      text: (m[2] ?? "").trim(),
      id: slugifyHeading((m[2] ?? "").trim()),
    }));

    let html = md.render(body);
    for (const h of headings) {
      html = html.replace(
        new RegExp(`<h${h.level}>(${h.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})</h${h.level}>`),
        `<h${h.level} id="${h.id}">$1</h${h.level}>`,
      );
    }

    return {
      slug,
      title: data['title'] ?? slug,
      description: data['description'] ?? "",
      group: data['group'] ?? "Docs",
      order: orderMatch ? Number(orderMatch[1] ?? 999) : 999,
      html,
      headings,
    };
  })
  .sort((a, b) => a.order - b.order);

export const docGroups: { group: string; items: DocMeta[] }[] = docs.reduce(
  (acc, doc) => {
    const found = acc.find((g) => g.group === doc.group);
    if (found) found.items.push(doc);
    else acc.push({ group: doc.group, items: [doc] });
    return acc;
  },
  [] as { group: string; items: DocMeta[] }[],
);

export const getDoc = (slug: string) => docs.find((d) => d.slug === slug);
export const getAdjacent = (slug: string) => {
  const i = docs.findIndex((d) => d.slug === slug);
  return { prev: i > 0 ? docs[i - 1] : undefined, next: i >= 0 ? docs[i + 1] : undefined };
};

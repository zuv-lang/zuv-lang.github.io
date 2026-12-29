import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";

const SITE_URL = "https://zuv-lang.github.io";

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseDocFrontmatter(raw: string): Record<string, string> {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  const data: Record<string, string> = {};
  if (!match) return data;
  for (const line of (match[1] ?? "").split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    data[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
  }
  return data;
}

function replaceTag(html: string, pattern: RegExp, replacement: string): string {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function zuvSeoPlugin(): Plugin {
  const docsDir = path.resolve(import.meta.dirname, "src/content/docs");
  const distDir = path.resolve(import.meta.dirname, "dist");

  return {
    name: "zuv-seo-plugin",
    closeBundle() {
      const indexHtmlPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");
      const entries: Array<{ slug: string; title: string; description: string }> = [];

      if (fs.existsSync(docsDir)) {
        const files = fs
          .readdirSync(docsDir)
          .filter((file) => file.endsWith(".md") && file.toLowerCase() !== "readme.md")
          .sort();
        for (const fileName of files) {
          const slug = fileName.replace(/\.md$/, "").replace(/^\d+-/, "");
          const raw = fs.readFileSync(path.join(docsDir, fileName), "utf8");
          const data = parseDocFrontmatter(raw);
          entries.push({
            slug,
            title: data.title || slug,
            description:
              data.description ||
              `Read the ${data.title || slug} documentation for the Zuv programming language.`,
          });
        }
      }

      // Emit sitemap.xml
      const urls = [
        `${SITE_URL}/`,
        ...entries.map((entry) => `${SITE_URL}/docs/${entry.slug}/`),
      ];
      const sitemapXml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((loc) => `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`).join("\n") +
        `\n</urlset>\n`;
      fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

      // Emit per-doc static HTML snapshots so Discord, Slack, X, and Google get route-specific metadata
      for (const entry of entries) {
        const pageTitle = `${entry.title} — Zuv Docs`;
        const canonical = `${SITE_URL}/docs/${entry.slug}/`;
        const escapedTitle = escapeHtmlAttr(pageTitle);
        const escapedDesc = escapeHtmlAttr(entry.description);
        const escapedUrl = escapeHtmlAttr(canonical);

        let pageHtml = baseHtml;
        pageHtml = replaceTag(pageHtml, /<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`);
        pageHtml = replaceTag(
          pageHtml,
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="description" content="${escapedDesc}" />`,
        );
        pageHtml = replaceTag(
          pageHtml,
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
          `<link rel="canonical" href="${escapedUrl}" />`,
        );
        pageHtml = replaceTag(
          pageHtml,
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:url" content="${escapedUrl}" />`,
        );
        pageHtml = replaceTag(
          pageHtml,
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:title" content="${escapedTitle}" />`,
        );
        pageHtml = replaceTag(
          pageHtml,
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:description" content="${escapedDesc}" />`,
        );
        pageHtml = replaceTag(
          pageHtml,
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:title" content="${escapedTitle}" />`,
        );
        pageHtml = replaceTag(
          pageHtml,
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:description" content="${escapedDesc}" />`,
        );

        const outDir = path.join(distDir, "docs", entry.slug);
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, "index.html"), pageHtml, "utf8");
      }
    },
  };
}

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true,
    }),
    viteReact(),
    tailwindcss(),
    zuvSeoPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});

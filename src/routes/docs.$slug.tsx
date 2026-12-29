import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Pencil } from "lucide-react";
import { docs, getAdjacent, getDoc } from "@/lib/docs";
import { useDocumentSeo } from "@/lib/seo";

export const Route = createFileRoute("/docs/$slug")({
  loader: ({ params }) => {
    const doc = getDoc(params.slug);
    if (!doc) throw notFound();
    return { doc, ...getAdjacent(params.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Page not found — Zuv Docs" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.doc.title} — Zuv Docs`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.doc.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.doc.description },
      ],
    };
  },
  component: DocPage,
});

function DocPage() {
  const { doc, prev, next } = Route.useLoaderData();
  useDocumentSeo({
    title: `${doc.title} — Zuv Docs`,
    description:
      doc.description ||
      `Read the ${doc.title} documentation for the Zuv programming language.`,
    path: `/docs/${doc.slug}/`,
  });

  return (
    <div className="flex min-w-0 flex-1 gap-10 py-10 lg:pl-10">
      <article className="min-w-0 flex-1 pb-20">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
          {doc.group}
        </p>
        <div className="doc-body" dangerouslySetInnerHTML={{ __html: doc.html }} />

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
          {prev ? (
            <Link
              to="/docs/$slug"
              params={{ slug: prev.slug }}
              className="group flex flex-col rounded-lg border border-border p-4 transition-colors hover:border-primary/60 sm:w-64"
            >
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ArrowLeft className="size-3" /> Previous
              </span>
              <span className="mt-1 font-medium">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to="/docs/$slug"
              params={{ slug: next.slug }}
              className="group flex flex-col rounded-lg border border-border p-4 text-right transition-colors hover:border-primary/60 sm:w-64"
            >
              <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                Next <ArrowRight className="size-3" />
              </span>
              <span className="mt-1 font-medium">{next.title}</span>
            </Link>
          )}
        </div>
      </article>

      <aside className="sticky top-24 hidden h-fit w-56 shrink-0 xl:block">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          On this page
        </p>
        <ul className="flex flex-col gap-1.5 border-l border-border">
          {doc.headings.map((h) => (
            <li key={h.id} style={{ paddingLeft: h.level === 3 ? "1.5rem" : "0.75rem" }}>
              <a
                href={`#${h.id}`}
                className="block text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`https://github.com/zuv-lang/zuv`}
          target="_blank"
          rel="noreferrer"
          className="mt-6 flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <Pencil className="size-3.5" /> Edit this page
        </a>
      </aside>
    </div>
  );
}

export const allDocSlugs = docs.map((d) => d.slug);

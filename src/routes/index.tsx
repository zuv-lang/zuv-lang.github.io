import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, Github, Shield, Terminal, Workflow, Zap } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { docGroups } from "@/lib/docs";
import { useDocumentSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zuv — Write Less, Do More. Code Like You Chat." },
      {
        name: "description",
        content:
          "Zuv is a statically typed, LLVM-compiled programming language for developers and AI agents — parenthesis-free syntax, a static borrow checker, and native threads.",
      },
      { property: "og:title", content: "Zuv — Write Less, Do More" },
      {
        property: "og:description",
        content:
          "A statically typed, LLVM-compiled programming language built for developers and AI agents, with parenthesis-free syntax and zero GC.",
      },
    ],
  }),
  component: Home,
});

const features = [
  {
    icon: Terminal,
    title: "Parenthesis-free syntax",
    body: "Declare and call without ceremony: add a, b { -> a + b } and factorial 5.",
  },
  {
    icon: Shield,
    title: "Static borrow checker",
    body: "Compile-time ownership with & and &let. Memory safety with zero GC overhead.",
  },
  {
    icon: Cpu,
    title: "In-process LLVM",
    body: "Machine code emitted directly through LLVM-C — no external compiler dependencies.",
  },
  {
    icon: Workflow,
    title: "Threads and async",
    body: "Native OS threads with wrk, spn and jn, plus coroutines with asc and awt.",
  },
];

const sample = `imp str, arr

MAX_ITEMS = 100

main {
    prnt "Welcome to Zuv!"

    items = [10, 20]
    items.push 30
    lg items.len

    msg = "Hello World"
    if msg.contains "World" {
        lg msg.len
    }
}`;

function Home() {
  useDocumentSeo({
    title: "Zuv — Write Less, Do More | Programming Language for AI Agents",
    description:
      "Zuv is a statically typed, LLVM-compiled programming language for developers and AI agents — parenthesis-free syntax, a static borrow checker, and native threads.",
    path: "/",
  });

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
          <div
            className="absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full opacity-15 blur-3xl"
            style={{ background: "var(--primary)" }}
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-32">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
                <Zap className="size-3 text-primary" /> 100% self-hosting compiler
              </span>
              <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                Write less,
                <br />
                <span className="text-voltage">do more.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg text-muted-foreground">
                Zuv is a statically typed, LLVM-compiled programming language for developers and AI
                agents — stripping away syntax ceremony so writing code feels as direct as sending a
                message.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="gap-2 font-medium">
                  <Link to="/docs/$slug" params={{ slug: "introduction" }}>
                    Read the docs <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary" className="gap-2">
                  <a href="https://github.com/zuv-lang/zuv" target="_blank" rel="noreferrer">
                    <Github className="size-4" /> Source
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-code shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                <span className="size-2.5 rounded-full bg-destructive/70" />
                <span className="size-2.5 rounded-full bg-primary/75" />
                <span className="size-2.5 rounded-full bg-[#c98b2c]/70" />
                <span className="ml-2 font-mono text-xs text-muted-foreground">main.zv</span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-foreground/90">
                {sample}
              </pre>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight">Built for speed, end to end</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
              >
                <f.icon className="size-5 text-primary" />
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-surface/40">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <h2 className="text-3xl font-semibold tracking-tight">Documentation</h2>
            <p className="mt-2 text-muted-foreground">
              Generated at build time from zuv-lang/zuv-docs.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {docGroups.map((group) => (
                <div key={group.group}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary">
                    {group.group}
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to="/docs/$slug"
                          params={{ slug: item.slug }}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-mono">zuv — MIT licensed</p>
          <a
            href="https://github.com/zuv-lang/zuv"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            github.com/zuv-lang/zuv
          </a>
        </div>
      </footer>
    </div>
  );
}

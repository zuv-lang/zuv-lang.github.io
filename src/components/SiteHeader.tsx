import { Link } from "@tanstack/react-router";
import { Github, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[100rem] items-center gap-6 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Zap className="size-4" strokeWidth={2.5} />
          </span>
          <span className="font-mono text-lg font-semibold tracking-tight">zuv</span>
          <span className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
            .zv
          </span>
        </Link>

        <nav className="ml-auto flex items-center gap-1 text-sm">
          <Link
            to="/docs/$slug"
            params={{ slug: "introduction" }}
            className="rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            Docs
          </Link>
          <Link
            to="/docs/$slug"
            params={{ slug: "language-tour" }}
            className="hidden rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:block"
          >
            Language
          </Link>
          <Button asChild size="sm" variant="secondary" className="ml-2 gap-1.5">
            <a href="https://github.com/zuv-lang/zuv" target="_blank" rel="noreferrer">
              <Github className="size-4" />
              GitHub
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}

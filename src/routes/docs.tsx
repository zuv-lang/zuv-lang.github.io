import { createFileRoute, Outlet, Link } from "@tanstack/react-router";
import { docGroups } from "@/lib/docs";
import { SiteHeader } from "@/components/SiteHeader";
import { ScrollArea } from "@/components/ui/scroll-area";

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
});

function DocsLayout() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto flex max-w-[100rem] px-4 sm:px-6">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 border-r border-border pr-4 lg:block">
          <ScrollArea className="h-full py-8">
            <nav className="flex flex-col gap-7">
              {docGroups.map((group) => (
                <div key={group.group}>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {group.group}
                  </p>
                  <ul className="flex flex-col gap-0.5">
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to="/docs/$slug"
                          params={{ slug: item.slug }}
                          className="block rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                          activeProps={{
                            className:
                              "block rounded-md px-2.5 py-1.5 text-sm bg-secondary text-primary font-medium",
                          }}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </ScrollArea>
        </aside>
        <Outlet />
      </div>
    </div>
  );
}

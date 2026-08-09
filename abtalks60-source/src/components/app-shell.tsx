import { Link, useRouterState } from "@tanstack/react-router";
import { Flame, Home, CalendarCheck, User } from "lucide-react";
import type { ReactNode } from "react";

export function AppShell({
  children,
  title,
  streak,
}: {
  children: ReactNode;
  title: string;
  streak: number;
}) {
  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-2xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3.5">
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              ABTalks 60
            </p>
            <h1 className="truncate text-lg font-semibold">{title}</h1>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-3 py-1.5">
            <Flame className="size-4 text-primary" />
            <span className="tabular text-sm font-semibold text-primary">{streak}</span>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-5 pt-5">{children}</main>
      <BottomNav />
    </div>
  );
}

function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = [
    { to: "/dashboard", label: "Home", icon: Home, match: "/dashboard" },
    { to: "/day/12", label: "Today", icon: CalendarCheck, match: "/day" },
    { to: "/", label: "About", icon: User, match: "/x-none" },
  ] as const;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border/70 bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl">
        {items.map((item) => {
          const active = pathname.startsWith(item.match);
          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex flex-1 flex-col items-center gap-1 py-3 text-[11px] font-medium transition-colors ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <item.icon className="size-5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </h2>
  );
}

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-border/70 bg-card p-4 lift ${className}`}
    >
      {children}
    </section>
  );
}

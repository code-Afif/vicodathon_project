import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Flame,
  ShieldCheck,
  ArrowRight,
  Trophy,
  AlertTriangle,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { AppShell, Panel, SectionLabel } from "@/components/app-shell";
import { student, days, dayTwelve } from "@/data/challenge";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your Dashboard — ABTalks 60" },
      {
        name: "description",
        content:
          "Your streak, today's task, challenge progress and standing in the ABTalks 60 cohort.",
      },
      { property: "og:title", content: "Your ABTalks 60 dashboard" },
      {
        property: "og:description",
        content: "Track your streak, today's build task and your standing in the cohort.",
      },
    ],
  }),
  component: Dashboard,
});

const dotClass: Record<string, string> = {
  done: "bg-[var(--proof)]/85",
  shielded: "bg-[var(--shield)]/80",
  missed: "bg-destructive/60",
  today: "ember-fill ring-2 ring-primary/50",
  locked: "bg-secondary",
};

function Dashboard() {
  const pct = Math.round((student.daysCompleted / student.totalDays) * 100);

  return (
    <AppShell title={`Hey, ${student.name.split(" ")[0]}`} streak={student.currentStreak}>
      {/* Streak hero */}
      <Panel className="night-glow">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Current streak
            </p>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="tabular font-display text-5xl font-bold leading-none text-primary">
                {student.currentStreak}
              </span>
              <span className="text-sm text-muted-foreground">days</span>
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Longest: {student.longestStreak} days · Track: {student.track}
            </p>
          </div>
          <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-primary/10">
            <Flame className="size-8 text-primary" />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-[color-mix(in_oklab,var(--shield)_40%,transparent)] bg-[color-mix(in_oklab,var(--shield)_10%,transparent)] px-3 py-2.5">
          <ShieldCheck className="size-4 shrink-0 text-[var(--shield)]" />
          <p className="text-xs text-muted-foreground">
            <span className="text-foreground">{student.shieldsLeft} Streak Shield left.</span>{" "}
            Day 10 was repaired for you.
          </p>
        </div>
      </Panel>

      {/* Missed day recovery — edge case */}
      <div className="mt-4 rounded-2xl border border-destructive/40 bg-destructive/10 p-4">
        <div className="flex gap-3">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-destructive" />
          <div className="min-w-0">
            <h2 className="text-sm font-semibold">Day 9 is still open</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              You missed it and your shield window closed. It doesn't cost you your current
              streak — but finishing it moves your completion to 12/60.
            </p>
            <Link
              to="/day/$day"
              params={{ day: "9" }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold"
            >
              Catch up on Day 9 <ChevronRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Today's task */}
      <div className="mt-6">
        <SectionLabel>Today · Day {dayTwelve.day}</SectionLabel>
        <Panel>
          <span className="inline-flex rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            {dayTwelve.theme} · {dayTwelve.estimateMins} min
          </span>
          <h3 className="mt-3 text-lg font-semibold leading-snug">{dayTwelve.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {dayTwelve.brief.split(". ").slice(0, 2).join(". ")}.
          </p>
          <Link
            to="/day/$day"
            params={{ day: "12" }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold ember-fill"
          >
            Open today's task <ArrowRight className="size-4" />
          </Link>
          <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
            Submit before 11:59 PM IST to keep the streak
          </p>
        </Panel>
      </div>

      {/* Progress */}
      <div className="mt-6">
        <SectionLabel>Progress</SectionLabel>
        <Panel>
          <div className="flex items-end justify-between">
            <p className="font-display text-2xl font-bold leading-none">
              {student.daysCompleted}
              <span className="text-base font-medium text-muted-foreground">
                /{student.totalDays}
              </span>
            </p>
            <p className="tabular text-sm font-semibold text-primary">{pct}%</p>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full ember-fill" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            48 days to go. At your pace you finish on 7 Oct.
          </p>

          <div className="mt-4 grid grid-cols-10 gap-1.5">
            {days.map((d) => (
              <Link
                key={d.day}
                to="/day/$day"
                params={{ day: String(d.day) }}
                aria-label={`Day ${d.day}: ${d.status}`}
                className={`grid aspect-square place-items-center rounded-[6px] text-[9px] font-semibold ${
                  dotClass[d.status]
                } ${d.status === "locked" ? "text-muted-foreground" : "text-background"}`}
              >
                {d.day % 10 === 0 || d.day === 1 ? d.day : ""}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-muted-foreground">
            <Legend color="bg-[var(--proof)]/85" label="Done" />
            <Legend color="bg-[var(--shield)]/80" label="Shielded" />
            <Legend color="bg-destructive/60" label="Missed" />
            <Legend color="ember-fill" label="Today" />
          </div>
        </Panel>
      </div>

      {/* Standing */}
      <div className="mt-6">
        <SectionLabel>Your standing</SectionLabel>
        <Panel>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Trophy className="size-4 shrink-0 text-primary" /> Rank #{student.rank}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                of {student.cohortSize.toLocaleString("en-IN")} students · top{" "}
                {100 - student.percentile}% of cohort 7
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-secondary px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
              {student.college}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {student.badges.map((b) => (
              <div
                key={b.id}
                className={`rounded-xl border p-2.5 text-center ${
                  b.earned
                    ? "border-primary/35 bg-primary/10"
                    : "border-border/60 bg-secondary/40 opacity-60"
                }`}
              >
                <Sparkles
                  className={`mx-auto size-4 ${b.earned ? "text-primary" : "text-muted-foreground"}`}
                />
                <p className="mt-1.5 text-[10px] font-semibold leading-tight">{b.label}</p>
                <p className="mt-0.5 text-[9px] leading-tight text-muted-foreground">
                  {b.earned ? "Earned" : b.hint}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Empty profile — edge case */}
      {!student.profileComplete && (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-card/50 p-4">
          <h2 className="text-sm font-semibold">Your profile is 2 fields from done</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Recruiters browsing cohort 7 only see completed profiles. Takes a minute.
          </p>
          <ul className="mt-3 space-y-2">
            {student.missingProfileFields.map((f) => (
              <li
                key={f}
                className="flex items-center justify-between rounded-xl bg-secondary/60 px-3 py-2.5 text-xs"
              >
                <span>{f}</span>
                <ChevronRight className="size-3.5 shrink-0 text-muted-foreground" />
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-8 text-center text-[11px] text-muted-foreground">
        Demo data · ABTalks 60
      </p>
    </AppShell>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`size-2.5 rounded-[3px] ${color}`} />
      {label}
    </span>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Github,
  Linkedin,
  Check,
  Clock,
  Copy,
  ChevronLeft,
  Lightbulb,
  ShieldCheck,
  PartyPopper,
} from "lucide-react";
import { AppShell, Panel, SectionLabel } from "@/components/app-shell";
import { getDay, student } from "@/data/challenge";

export const Route = createFileRoute("/day/$day")({
  head: ({ params }) => ({
    meta: [
      { title: `Day ${params.day}: today's build task — ABTalks 60` },
      {
        name: "description",
        content:
          "Read the day's task, understand what to build, and submit your GitHub commit and LinkedIn post as proof of work.",
      },
      { property: "og:title", content: `ABTalks 60 · Day ${params.day}` },
      {
        property: "og:description",
        content: "Read the task, build it tonight, submit your proof of work.",
      },
    ],
  }),
  component: ChallengeDayPage,
});

function ChallengeDayPage() {
  const { day } = Route.useParams();
  const data = getDay(Number(day));

  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const ghValid = /github\.com\/.+/.test(github.trim());
  const liValid = /linkedin\.com\/.+/.test(linkedin.trim());
  const ready = ghValid && liValid;
  const isLate = data.status === "missed";

  const draft = `Day ${data.day} of #ABTalks60 — ${data.title}.\n\n${data.linkedInHint}\n\nLearning in public, one commit at a time.`;

  return (
    <AppShell title={`Day ${data.day}`} streak={student.currentStreak}>
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground"
      >
        <ChevronLeft className="size-3.5" /> Dashboard
      </Link>

      {/* Task */}
      <Panel className="mt-3 night-glow">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            {data.theme}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            <Clock className="size-3" /> ~{data.estimateMins} min
          </span>
          {isLate ? (
            <span className="rounded-full bg-destructive/15 px-2.5 py-1 text-[11px] font-medium text-destructive">
              Catch-up day
            </span>
          ) : (
            <span className="rounded-full bg-primary/12 px-2.5 py-1 text-[11px] font-medium text-primary">
              Due 11:59 PM IST
            </span>
          )}
        </div>
        <h2 className="mt-3 text-[1.4rem] font-bold leading-tight">{data.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{data.brief}</p>
      </Panel>

      {/* What to build */}
      <div className="mt-6">
        <SectionLabel>What needs to be built</SectionLabel>
        <Panel>
          <ol className="space-y-3.5">
            {data.buildSteps.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="tabular grid size-6 shrink-0 place-items-center rounded-lg bg-secondary text-[11px] font-bold text-primary">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex gap-3 rounded-xl bg-secondary/60 p-3">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              Done beats perfect. A rough version that runs counts. A beautiful version on
              your laptop does not.
            </p>
          </div>
        </Panel>
      </div>

      {/* Submit proof */}
      <div className="mt-6">
        <SectionLabel>Submit your proof of work</SectionLabel>

        {submitted ? (
          <Panel className="text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-2xl bg-[color-mix(in_oklab,var(--proof)_18%,transparent)]">
              <PartyPopper className="size-6 text-[var(--proof)]" />
            </div>
            <h3 className="mt-3 text-lg font-semibold">Day {data.day} logged</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {isLate
                ? "Catch-up accepted. Completion is now 12/60."
                : `Streak is now ${student.currentStreak + 1} days. Day ${data.day + 1} unlocks at 5 AM.`}
            </p>
            <Link
              to="/dashboard"
              className="mt-5 flex w-full items-center justify-center rounded-2xl px-4 py-3.5 text-sm font-semibold ember-fill"
            >
              Back to dashboard
            </Link>
          </Panel>
        ) : (
          <Panel>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (ready) setSubmitted(true);
              }}
            >
              <Field
                icon={Github}
                label="GitHub commit or repo URL"
                placeholder="https://github.com/you/project/commit/a1b2c3"
                value={github}
                onChange={setGithub}
                valid={ghValid}
                hint="Paste the exact commit if you can — it timestamps your work."
              />

              <div className="mt-5">
                <Field
                  icon={Linkedin}
                  label="LinkedIn post URL"
                  placeholder="https://linkedin.com/posts/..."
                  value={linkedin}
                  onChange={setLinkedin}
                  valid={liValid}
                  hint={data.linkedInHint}
                />
                <div className="mt-3 rounded-xl border border-border/70 bg-secondary/50 p-3">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                    <p className="min-w-0 whitespace-pre-line text-[11px] leading-relaxed text-muted-foreground">
                      {draft}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(draft);
                        setCopied(true);
                      }}
                      className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-semibold"
                    >
                      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="mt-2 text-[10px] text-muted-foreground">
                    Starter draft — edit it so it sounds like you.
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="note"
                  className="text-xs font-semibold text-muted-foreground"
                >
                  What got you stuck? (optional)
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="One line. Future-you will thank you on day 60."
                  className="mt-2 w-full resize-none rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground/70 focus:border-primary/60"
                />
              </div>

              <button
                type="submit"
                disabled={!ready}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-4 text-sm font-semibold transition-opacity ${
                  ready
                    ? "ember-fill ember-glow"
                    : "cursor-not-allowed border border-border bg-secondary text-muted-foreground"
                }`}
              >
                {ready ? (
                  <>
                    <Check className="size-4" /> Submit Day {data.day}
                  </>
                ) : (
                  "Add both links to submit"
                )}
              </button>

              {!isLate && (
                <div className="mt-4 flex gap-2.5 rounded-xl border border-[color-mix(in_oklab,var(--shield)_40%,transparent)] bg-[color-mix(in_oklab,var(--shield)_10%,transparent)] p-3">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--shield)]" />
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Out of time tonight? Use a{" "}
                    <span className="text-foreground">Streak Shield</span> —{" "}
                    {student.shieldsLeft} left — and finish within 48 hours without losing
                    your {student.currentStreak}-day streak.
                  </p>
                </div>
              )}
            </form>
          </Panel>
        )}
      </div>

      <div className="mt-6 flex gap-3">
        <Link
          to="/day/$day"
          params={{ day: String(Math.max(1, data.day - 1)) }}
          className="flex-1 rounded-2xl border border-border bg-card px-4 py-3 text-center text-xs font-medium text-muted-foreground"
        >
          ← Day {Math.max(1, data.day - 1)}
        </Link>
        <span className="flex-1 rounded-2xl border border-dashed border-border px-4 py-3 text-center text-xs text-muted-foreground">
          Day {data.day + 1} locked
        </span>
      </div>

      <p className="mt-8 text-center text-[11px] text-muted-foreground">
        Demo data · ABTalks 60
      </p>
    </AppShell>
  );
}

function Field({
  icon: Icon,
  label,
  placeholder,
  value,
  onChange,
  valid,
  hint,
}: {
  icon: typeof Github;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  valid: boolean;
  hint: string;
}) {
  const touched = value.trim().length > 0;
  return (
    <div>
      <label className="flex items-center gap-2 text-xs font-semibold">
        <Icon className="size-3.5 text-muted-foreground" />
        {label}
        {valid && <Check className="size-3.5 text-[var(--proof)]" />}
      </label>
      <input
        type="url"
        inputMode="url"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-2 w-full rounded-xl border bg-background px-3 py-3 text-sm outline-none placeholder:text-muted-foreground/60 ${
          touched && !valid
            ? "border-destructive/70"
            : valid
              ? "border-[color-mix(in_oklab,var(--proof)_55%,transparent)]"
              : "border-input focus:border-primary/60"
        }`}
      />
      <p
        className={`mt-1.5 text-[11px] leading-relaxed ${
          touched && !valid ? "text-destructive" : "text-muted-foreground"
        }`}
      >
        {touched && !valid ? "That doesn't look like a valid link yet." : hint}
      </p>
    </div>
  );
}

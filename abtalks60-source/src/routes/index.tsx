import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Flame,
  Github,
  Linkedin,
  ShieldCheck,
  ArrowRight,
  Clock,
  Eye,
  Check,
} from "lucide-react";
import nightBuild from "@/assets/night-build.jpg";
import { trackOptions, testimonials } from "@/data/challenge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABTalks 60 — 60 Days. 60 Commits. One Public Streak." },
      {
        name: "description",
        content:
          "A 60-day coding challenge for Indian college students. Pick a track, build daily, post your proof, and get seen by recruiters.",
      },
      { property: "og:title", content: "ABTalks 60 — Build in public for 60 days" },
      {
        property: "og:description",
        content:
          "Pick a track, ship something every night, and turn 60 days into a public record recruiters can actually read.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden night-glow">
        <div className="mx-auto max-w-2xl px-5 pb-10 pt-8">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold tracking-tight">
              ABTalks<span className="text-primary">60</span>
            </span>
            <Link
              to="/dashboard"
              className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground"
            >
              I'm already in
            </Link>
          </div>

          <div className="mt-9">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1.5 text-[11px] font-medium text-primary">
              <Flame className="size-3.5" /> Cohort 7 · 4,820 students building
            </span>
            <h1 className="mt-5 text-[2.1rem] font-bold leading-[1.08]">
              60 nights.
              <br />
              60 things you
              <br />
              actually built.
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              ABTalks 60 is a daily coding challenge for Indian college students. You pick
              a track, build one small thing every day, and prove it with a{" "}
              <span className="text-foreground">GitHub commit</span> and a{" "}
              <span className="text-foreground">LinkedIn post</span>. That's it. In 60 days
              you stop saying you can code — your profile says it for you.
            </p>

            <div className="mt-6 space-y-3">
              <Link
                to="/day/12"
                className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-[15px] font-semibold ember-fill ember-glow"
              >
                Start Day 1 tonight <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/dashboard"
                className="flex w-full items-center justify-center rounded-2xl border border-border bg-card px-5 py-4 text-[15px] font-medium"
              >
                See a student's dashboard
              </Link>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="size-3.5" /> Free · ~45 min a day · no interviews to join
            </p>
          </div>

          <img
            src={nightBuild}
            width={1024}
            height={1280}
            alt="A student building a project on a laptop late at night in a hostel room"
            className="mt-9 h-64 w-full rounded-3xl border border-border/70 object-cover object-[60%_40%] lift"
          />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-2xl px-5 py-10">
        <h2 className="text-xl font-semibold">How a day works</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Most students do this at 11pm, after college. It's built for that.
        </p>
        <ol className="mt-6 space-y-3">
          {[
            {
              icon: Eye,
              title: "Open today's task",
              body: "One specific build task for your track. Small enough to finish tonight.",
            },
            {
              icon: Github,
              title: "Commit the work",
              body: "Paste your commit or repo link. Your code is the receipt.",
            },
            {
              icon: Linkedin,
              title: "Post what you learned",
              body: "Three lines is enough. Recruiters read the pattern, not the prose.",
            },
          ].map((step, i) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-border/70 bg-card p-4"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary">
                <step.icon className="size-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Step {i + 1}
                </p>
                <h3 className="mt-0.5 text-[15px] font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Streak shield — the thoughtful idea */}
      <section className="mx-auto max-w-2xl px-5 pb-10">
        <div className="rounded-3xl border border-[color-mix(in_oklab,var(--shield)_45%,transparent)] bg-[color-mix(in_oklab,var(--shield)_10%,var(--card))] p-5">
          <ShieldCheck className="size-6 text-[var(--shield)]" />
          <h2 className="mt-3 text-lg font-semibold">
            Miss one night? Your streak survives.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Exams happen. Illness happens. You get{" "}
            <span className="text-foreground">2 Streak Shields</span> across the 60 days —
            catch up within 48 hours and the day is repaired instead of erased. Most
            students quit after one missed day. This is the fix.
          </p>
        </div>
      </section>

      {/* Tracks */}
      <section className="mx-auto max-w-2xl px-5 pb-10">
        <h2 className="text-xl font-semibold">Pick one track</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          You can switch once, in the first week.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {trackOptions.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-border/70 bg-card p-4"
            >
              <h3 className="text-[15px] font-semibold">{t.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Proof / trust */}
      <section className="mx-auto max-w-2xl px-5 pb-10">
        <div className="grid grid-cols-3 gap-3 rounded-2xl border border-border/70 bg-card p-4 text-center">
          {[
            { n: "4,820", l: "in cohort 7" },
            { n: "61%", l: "finish 60 days" },
            { n: "180+", l: "colleges" },
          ].map((s) => (
            <div key={s.l}>
              <p className="tabular font-display text-xl font-bold text-primary">{s.n}</p>
              <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                {s.l}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="rounded-2xl border border-border/70 bg-card p-4"
            >
              <blockquote className="text-sm leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-3 text-xs text-muted-foreground">
                {t.name} · {t.college}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Honest expectations */}
      <section className="mx-auto max-w-2xl px-5 pb-10">
        <h2 className="text-xl font-semibold">What you're signing up for</h2>
        <ul className="mt-4 space-y-2.5">
          {[
            "One task a day, sized for ~45 minutes.",
            "Public work. Your commits and posts are visible.",
            "No certificates for showing up — only for finishing.",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm text-muted-foreground">
              <Check className="mt-0.5 size-4 shrink-0 text-[var(--proof)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-2xl px-5 pb-16">
        <div className="rounded-3xl border border-border/70 bg-card p-6 text-center lift">
          <h2 className="text-xl font-semibold">Day 1 starts whenever you do.</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tonight is a fine time. Tomorrow is day 2.
          </p>
          <Link
            to="/day/12"
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-[15px] font-semibold ember-fill"
          >
            Join cohort 7 <ArrowRight className="size-4" />
          </Link>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          ABTalks 60 · built in public, by students
        </p>
      </section>
    </div>
  );
}

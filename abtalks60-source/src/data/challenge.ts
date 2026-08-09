// Mocked data for the ABTalks 60-day challenge.
// No auth / no database: this file is the single source of truth for the UI.

export type DayStatus = "done" | "missed" | "today" | "locked" | "shielded";

export type ChallengeDay = {
  day: number;
  status: DayStatus;
  title: string;
  theme: string;
  brief: string;
  buildSteps: string[];
  estimateMins: number;
  linkedInHint: string;
  submittedAt?: string | undefined;
};

export type Student = {
  name: string;
  handle: string;
  college: string;
  track: string;
  avatarInitials: string;
  profileComplete: boolean;
  missingProfileFields: string[];
  currentStreak: number;
  longestStreak: number;
  shieldsLeft: number;
  daysCompleted: number;
  totalDays: number;
  rank: number;
  cohortSize: number;
  percentile: number;
  badges: { id: string; label: string; earned: boolean; hint: string }[];
};

export const student: Student = {
  name: "Ananya Rao",
  handle: "ananyabuilds",
  college: "VIT Vellore",
  track: "Full-Stack Web",
  avatarInitials: "AR",
  profileComplete: false,
  missingProfileFields: ["Add your LinkedIn URL", "Pick a target role"],
  currentStreak: 6,
  longestStreak: 9,
  shieldsLeft: 1,
  daysCompleted: 11,
  totalDays: 60,
  rank: 214,
  cohortSize: 4820,
  percentile: 96,
  badges: [
    { id: "first-commit", label: "First Commit", earned: true, hint: "Ship day 1" },
    { id: "week-one", label: "Week One", earned: true, hint: "7 days in a row" },
    { id: "night-owl", label: "Night Owl", earned: true, hint: "5 submissions after 11pm" },
    { id: "public-voice", label: "Public Voice", earned: true, hint: "10 LinkedIn posts" },
    { id: "half-way", label: "Halfway", earned: false, hint: "Reach day 30" },
    { id: "finisher", label: "Finisher", earned: false, hint: "Complete all 60 days" },
  ],
};

// Day 12 is "today" in this mock. Day 9 was missed, day 10 saved by a shield.
const statusFor = (day: number): DayStatus => {
  if (day === 12) return "today";
  if (day === 9) return "missed";
  if (day === 10) return "shielded";
  if (day < 12) return "done";
  return "locked";
};

const titles: Record<number, { title: string; theme: string }> = {
  9: { title: "Deploy your first API route", theme: "Backend" },
  10: { title: "Form validation that feels good", theme: "Frontend" },
  11: { title: "Persist data with a real schema", theme: "Data" },
  12: { title: "Build a search that forgives typos", theme: "Frontend + Logic" },
  13: { title: "Add pagination without a library", theme: "Frontend" },
};

export const days: ChallengeDay[] = Array.from({ length: 60 }, (_, i) => {
  const day = i + 1;
  const meta = titles[day] ?? {
    title: `Day ${day} build task`,
    theme: "Full-Stack Web",
  };
  return {
    day,
    status: statusFor(day),
    title: meta.title,
    theme: meta.theme,
    estimateMins: 45,
    brief:
      "Ship a small, working thing today. It does not need to be impressive — it needs to exist, be public, and be explainable in two sentences.",
    buildSteps: [
      "Build the feature in a repo you already have.",
      "Commit with a message a recruiter could read.",
      "Post what you learned in 3 lines on LinkedIn.",
    ],
    linkedInHint: "What broke, what you tried, what finally worked.",
    submittedAt: statusFor(day) === "done" ? "11:42 PM" : undefined,
  };
});

export const dayTwelve: ChallengeDay = {
  day: 12,
  status: "today",
  title: "Build a search that forgives typos",
  theme: "Frontend + Logic",
  estimateMins: 45,
  brief:
    "Most student projects have a search box that only works if you spell things perfectly. Today you fix that. Add a search input to any existing project of yours and make it tolerate small mistakes — extra spaces, wrong case, one wrong letter.",
  buildSteps: [
    "Add a search input to a list you already render somewhere.",
    "Normalise the query: trim it, lowercase it, collapse double spaces.",
    "Match loosely — substring match first, then a simple edit-distance fallback of 1 character.",
    "Show a friendly empty state: 'No results for “helo”. Did you mean “hello”?'",
    "Commit it, then write one LinkedIn post explaining fuzzy matching in plain English.",
  ],
  linkedInHint:
    "Explain why exact-match search is a bad default, and show the one line of code that fixed it.",
};

export const getDay = (n: number): ChallengeDay =>
  n === 12 ? dayTwelve : (days[n - 1] ?? days[0]!);

export const trackOptions = [
  { name: "Full-Stack Web", blurb: "React, APIs, databases, deploys." },
  { name: "AI / ML", blurb: "Notebooks, models, small useful tools." },
  { name: "Mobile", blurb: "One app, shipped screen by screen." },
  { name: "DevOps", blurb: "Pipelines, containers, uptime." },
];

export const testimonials = [
  {
    quote:
      "I had zero GitHub activity in 3 years of college. Day 41 is when a recruiter actually messaged me.",
    name: "Rohit K.",
    college: "NIT Trichy",
  },
  {
    quote:
      "Posting daily felt cringe for a week. Then it just became my study log — and people started replying.",
    name: "Sneha M.",
    college: "Anna University",
  },
];

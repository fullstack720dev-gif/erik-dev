// All site copy lives here. Edit this file to update the portfolio;
// no component code needs to change.

export const site = {
  name: "Brandon Ma",
  initials: "BM",
  role: "Senior Software Engineer",
  location: "San Diego, CA",
  url: "https://prometheus-unbound.netlify.app",
  // Photo shown in the intro (file in /public). Set to null to show initials instead.
  photo: "/profile.jpg" as string | null,
  headline: ["I build", "software that holds up", "when it matters."],
  intro:
    "Nine years of shipping and running production systems, from network infrastructure to healthcare data. I like clear, testable designs over clever ones.",
  currently: "Open to new opportunities",
  email: "brandonma995@outlook.com",
  // Add links here, e.g. { label: "GitHub", href: "https://github.com/you" }
  socials: [] as { label: string; href: string }[],
  // Short principles shown in the moving band under the intro.
  principles: [
    "Clear over clever",
    "Built to be operated",
    "Tested where it counts",
    "Calm in production",
    "Simple by default",
  ],
  // Headline numbers. Values animate up when scrolled into view.
  stats: [
    { value: 9, suffix: "+", label: "Years building software" },
    { value: 4, suffix: "", label: "Companies, from Big Tech to startups" },
    { value: 3, suffix: "", label: "Industries: networking, health data, enterprise" },
  ],
};

export type JourneyStep = {
  period: string;
  title: string;
  org: string;
  place: string;
  note?: string;
};

// Career journey: roles, places and dates only.
export const journey: JourneyStep[] = [
  { period: "2023 — Now", title: "Senior Software Engineer", org: "Xoriant", place: "Sunnyvale, CA · Remote" },
  { period: "2020 — 2023", title: "Senior Software Engineer", org: "Datavant", place: "San Francisco, CA · Remote" },
  { period: "2017 — 2020", title: "Software Engineer II", org: "Cisco", place: "San Jose, CA" },
  { period: "2016", title: "Software Engineering Intern", org: "Microsoft", place: "San Diego, CA" },
  { period: "2013 — 2017", title: "B.S. Computer Science", org: "San Diego State University", place: "San Diego, CA" },
];

export type Work = {
  title: string;
  summary: string;
  tags: string[];
  href?: string;
  year: string;
};

// Selected work. The section and its nav link stay hidden while this list is empty.
export const work: Work[] = [];

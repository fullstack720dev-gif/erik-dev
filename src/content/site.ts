// All site copy lives here. Edit this file to update the portfolio;
// no component code needs to change.

export const site = {
  name: "Brandon Ma",
  firstName: "Brandon",
  initials: "BM",
  role: "Senior Software Engineer",
  location: "San Diego, CA",
  url: "https://prometheus-unbound.netlify.app",
  // Photo shown in the intro (file in /public). Set to null to show initials instead.
  photo: "/profile.jpg" as string | null,

  greeting: "Hey, I'm Brandon",
  // The last line of the headline cycles through `rotating`.
  headline: ["I write code", "that survives"],
  rotating: ["Mondays.", "3 a.m. pages.", "real traffic.", "code review.", "the real world."],
  intro:
    "Senior engineer in sunny San Diego. Nine years of shipping things to production, getting paged when they break, and making sure they never break the same way twice.",
  currently: "Open to the next big build",

  email: "brandonma995@outlook.com",
  phone: "+1 (619) 607-3198",
  phoneHref: "tel:+16196073198",
  // Add links here, e.g. { label: "GitHub", href: "https://github.com/you" }
  socials: [] as { label: string; href: string }[],

  // Short lines shown in the moving band under the intro.
  principles: [
    "Boring code, exciting results",
    "Logs first, panic later",
    "Ship it, then make it better",
    "Clear beats clever",
    "Leave it better than you found it",
  ],

  // Headline numbers. Values count up when scrolled into view.
  stats: [
    { value: 9, from: 0, suffix: "+", label: "Years shipping to production", sub: "and still the one who reads the logs first" },
    { value: 4, from: 0, suffix: "", label: "Teams, from Big Tech to scale-up", sub: "Microsoft · Cisco · Datavant · Xoriant" },
    { value: 3, from: 0, suffix: "", label: "Industries that can't go down", sub: "networking · health data · enterprise" },
    { value: 2016, from: 1990, suffix: "", label: "First commit in Big Tech", sub: "a summer at Microsoft that started it all" },
  ],
};

export type Logo = {
  // Short text shown on the logo tile, plus its brand colour.
  mark: string;
  color: string;
  // Optional image in /public, e.g. "/logos/cisco.svg". Overrides `mark`.
  src?: string;
};

export type JourneyStep = {
  chapter: string;
  period: string;
  title: string;
  org: string;
  place: string;
  logo: Logo;
  story: string;
  learned: string[];
};

// Career journey, oldest first, told as chapters.
export const journey: JourneyStep[] = [
  {
    chapter: "The spark",
    period: "2013 — 2017",
    title: "B.S. Computer Science",
    org: "San Diego State University",
    place: "San Diego, CA",
    logo: { mark: "SDSU", color: "#c41230" },
    story:
      "Four years of algorithms, all-nighters, and figuring out that I liked building things people actually use more than acing the theory exam.",
    learned: ["Fundamentals", "Shipping side projects", "Learning how to learn"],
  },
  {
    chapter: "First taste of Big Tech",
    period: "Summer 2016",
    title: "Software Engineering Intern",
    org: "Microsoft",
    place: "San Diego, CA",
    logo: { mark: "MSFT", color: "#00a4ef" },
    story:
      "Built an internal tool that replaced a spreadsheet the QA team dreaded, then demoed it to the whole team. First lesson: the best software quietly removes a chore.",
    learned: ["Real code review", "Team Git workflows", "Demoing my work"],
  },
  {
    chapter: "Learning to ship at scale",
    period: "2017 — 2020",
    title: "Software Engineer II",
    org: "Cisco",
    place: "San Jose, CA",
    logo: { mark: "cisco", color: "#049fd9" },
    story:
      "Joined the team behind the portal support engineers use to manage network devices. Learned what it takes to keep a system healthy for hundreds of daily users, and how to debug the stuff that only breaks behind a corporate proxy.",
    learned: ["APIs people rely on", "Release discipline", "Debugging the weird ones"],
  },
  {
    chapter: "Data that really matters",
    period: "2020 — 2023",
    title: "Senior Software Engineer",
    org: "Datavant",
    place: "San Francisco, CA · Remote",
    logo: { mark: "datavant", color: "#7b61ff" },
    story:
      "Moved into healthcare data, where privacy isn't a feature but the whole point. Owned services that moved sensitive records between partners, carried the pager, and got comfortable owning things end to end.",
    learned: ["Owning on-call", "Privacy by design", "Infra as code"],
  },
  {
    chapter: "Leading from the keyboard",
    period: "2023 — Now",
    title: "Senior Software Engineer",
    org: "Xoriant",
    place: "Sunnyvale, CA · Remote",
    logo: { mark: "xoriant", color: "#ff6a3d" },
    story:
      "Leading core platform work for a healthcare client: modernizing legacy services, making deploys fast and boring, and writing the runbooks that let everyone sleep through the night. Also early on AI-assisted development, and the one who double-checks what the AI wrote.",
    learned: ["Technical leadership", "Fast, boring deploys", "AI-assisted engineering"],
  },
];

export type Work = {
  title: string;
  summary: string;
  tags: string[];
  href?: string;
  year: string;
};

// Selected work. The section and its nav link appear as soon as this list has an entry.
// Describe what YOU built or owned on each project. Copy the template below,
// uncomment it, and fill it in:
//
//   {
//     title: "Project name",
//     summary: "What you personally built or led, and the outcome.",
//     tags: ["Company", "Tech", "Tech"],
//     year: "2024",
//     href: "https://link-to-public-reference",
//   },
export const work: Work[] = [];

export type Credential = {
  title: string;
  issuer: string;
  year: string;
  href?: string;
};

// Awards and certifications. The section appears as soon as either list has an entry.
// `href` is optional: point it at the issuer's verification page (e.g. Credly).
//
//   { title: "Certification name", issuer: "Issuer", year: "2024", href: "https://verify-link" },
export const awards: Credential[] = [];
export const certifications: Credential[] = [
  { title: "Microsoft Certified: Azure Developer Associate", issuer: "Microsoft", year: "2021" },
];

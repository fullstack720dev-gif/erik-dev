// All site copy lives here. Edit this file to update the portfolio;
// no component code needs to change.

export const site = {
  name: "Brandon Ma",
  firstName: "Brandon",
  initials: "BM",
  role: "Senior Software Engineer",
  location: "San Diego, CA",
  url: "https://brandon-ma.netlify.app",
  // Photo shown in the intro (file in /public). Set to null to show initials instead.
  photo: "/profile.jpg" as string | null,

  greeting: "Hey, I'm Brandon",
  // The last line of the headline cycles through `rotating`.
  headline: ["I write code", "that survives"],
  rotating: ["Mondays.", "3 a.m. pages.", "real traffic.", "code review.", "the real world."],
  intro:
    "Senior engineer in sunny San Diego. 9+ years of shipping things to production, getting paged when they break, and making sure they never break the same way twice.",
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

export type Photo = {
  // Tried in order; the layer hides itself if none load.
  srcs: string[];
  caption: string;
  credit: string;
  // Source page with the photo's author and license.
  page: string;
};

export type JourneyStep = {
  photo?: Photo;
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
    chapter: "Where it clicked",
    period: "2013 — 2017",
    title: "B.S. Computer Science",
    org: "San Diego State University",
    photo: {
      srcs: ["https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Hepner_Hall%2C_San_Diego_State_University.jpg/1280px-Hepner_Hall%2C_San_Diego_State_University.jpg", "https://upload.wikimedia.org/wikipedia/commons/c/cc/Hepner_Hall%2C_San_Diego_State_University.jpg"],
      caption: "Hepner Hall, San Diego State University",
      credit: "Wikimedia Commons",
      page: "https://commons.wikimedia.org/wiki/File:Hepner_Hall,_San_Diego_State_University.jpg",
    },
    place: "San Diego, CA",
    logo: { mark: "SDSU", color: "#c41230", src: "https://www.google.com/s2/favicons?sz=128&domain=sdsu.edu" },
    story:
      "Four years of fundamentals, late-night labs and side projects, and the moment I realized I'd rather build things people use than just pass the exam.",
    learned: ["CS fundamentals", "Learning how to learn", "Building for fun"],
  },
  {
    chapter: "First taste of Big Tech",
    period: "Summer 2016",
    title: "Software Engineering Intern",
    org: "Microsoft",
    photo: {
      srcs: ["https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Aerial_Microsoft_West_Campus_August_2009.jpg/1280px-Aerial_Microsoft_West_Campus_August_2009.jpg", "https://upload.wikimedia.org/wikipedia/commons/d/d6/Aerial_Microsoft_West_Campus_August_2009.jpg"],
      caption: "Microsoft campus, Redmond",
      credit: "Jelson25 / Wikimedia Commons",
      page: "https://commons.wikimedia.org/wiki/File:Aerial_Microsoft_West_Campus_August_2009.jpg",
    },
    place: "San Diego, CA",
    logo: { mark: "MSFT", color: "#00a4ef", src: "/logos/microsoft.svg" },
    story:
      "My first look at how a world-class engineering team works day to day. Real code reviews, real standards, real users. I went back to school with a much higher bar for my own code.",
    learned: ["Code review culture", "Team workflows", "Raising the bar"],
  },
  {
    chapter: "Learning to ship",
    period: "2017 — 2020",
    title: "Software Engineer II",
    org: "Cisco",
    photo: {
      srcs: ["https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Ciscosystemsheadquarters.jpg/1280px-Ciscosystemsheadquarters.jpg", "https://upload.wikimedia.org/wikipedia/commons/4/45/Ciscosystemsheadquarters.jpg"],
      caption: "Cisco headquarters, San Jose",
      credit: "Wikimedia Commons",
      page: "https://commons.wikimedia.org/wiki/File:Ciscosystemsheadquarters.jpg",
    },
    place: "San Jose, CA",
    logo: { mark: "cisco", color: "#049fd9", src: "/logos/cisco.svg" },
    story:
      "First full-time role, building enterprise software in the networking world. This is where I learned to ship on a schedule, keep things running for real users, and enjoy digging into the weird bugs.",
    learned: ["Shipping on schedule", "Production mindset", "Debugging instincts"],
  },
  {
    chapter: "Data that really matters",
    period: "2020 — 2023",
    title: "Senior Software Engineer",
    org: "Datavant",
    photo: {
      srcs: ["https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/San_Francisco_skyline_from_Coit_Tower.jpg/1280px-San_Francisco_skyline_from_Coit_Tower.jpg", "https://upload.wikimedia.org/wikipedia/commons/6/6a/San_Francisco_skyline_from_Coit_Tower.jpg"],
      caption: "San Francisco skyline",
      credit: "Supercarwaar / Wikimedia Commons, CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:San_Francisco_skyline_from_Coit_Tower.jpg",
    },
    place: "San Francisco, CA · Remote",
    logo: { mark: "datavant", color: "#7b61ff", src: "https://www.google.com/s2/favicons?sz=128&domain=datavant.com" },
    story:
      "Healthcare data, where privacy isn't a feature but the whole point. I grew from shipping features to owning services end to end, pager included.",
    learned: ["End-to-end ownership", "Privacy first", "Remote collaboration"],
  },
  {
    chapter: "Leading from the keyboard",
    period: "2023 — Nov 2026",
    title: "Senior Software Engineer",
    org: "Xoriant",
    photo: {
      srcs: ["https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/AlumRockViewSiliconValley_w.jpg/1280px-AlumRockViewSiliconValley_w.jpg", "https://upload.wikimedia.org/wikipedia/commons/3/38/AlumRockViewSiliconValley_w.jpg"],
      caption: "Silicon Valley",
      credit: "Wikimedia Commons",
      page: "https://commons.wikimedia.org/wiki/File:AlumRockViewSiliconValley_w.jpg",
    },
    place: "Sunnyvale, CA · Remote",
    logo: { mark: "xoriant", color: "#ff6a3d", src: "https://www.google.com/s2/favicons?sz=128&domain=xoriant.com" },
    story:
      "Senior engineer on enterprise platforms for client teams. More ownership, more design decisions, and more time helping the people around me ship with confidence.",
    learned: ["Technical leadership", "Design decisions", "Client partnership"],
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

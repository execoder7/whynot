export type SeedPost = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverImage: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  publishedAt: Date;
};

export type SeedMedia = {
  publicId: string;
  kind: "video" | "podcast";
  title: string;
  description: string;
  embedUrl: string;
  thumbnail: string;
  platform: string;
  duration: string;
  tags: string[];
  episode: number;
  featured: boolean;
  published: boolean;
  publishedAt: Date;
};

export type SeedMerch = {
  title: string;
  slug: string;
  description: string;
  image: string;
  status: "concept" | "soon" | "live";
  price: string;
  buyUrl: string;
  tags: string[];
  displayOrder: number;
  published: boolean;
};

export type SeedProject = {
  title: string;
  slug: string;
  problem: string;
  outcome: string;
  body: string;
  image: string;
  externalUrl: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  publishedAt: Date;
};

export const marqueeItems = [
  "no perfect time",
  "ship the first draft",
  "ask better questions",
  "learn in public",
  "make the thing",
  "why not?",
];

export const seedPosts: SeedPost[] = [
  {
    title: "The Why Not Operating System",
    slug: "the-why-not-operating-system",
    excerpt:
      "A practical manifesto for turning vague curiosity into repeatable action without waiting for a dramatic reason.",
    coverImage: "",
    tags: ["Philosophy", "Build Log", "Systems"],
    featured: true,
    published: true,
    publishedAt: new Date("2026-01-12T12:00:00.000Z"),
    body: `# The Why Not Operating System

Most people wait for a reason big enough to feel safe. The Why Not approach starts smaller: if the downside is manageable and the upside teaches you something, begin.

## The loop

- **Notice the pull.** Curiosity is useful data, even before it is a plan.
- **Cut the first version down.** Make the smallest visible version of the idea.
- **Publish the learning.** A video, note, dashboard, sketch, or voice memo creates momentum.
- **Review without drama.** Keep what works, archive what does not, and ask again.

> The goal is not reckless action. The goal is removing imaginary permission slips.

This website is built to hold every future branch: essays, videos, podcasts, merch drops, and professional experiments. The rule stays the same: if there is no real reason not to, why not?`,
  },
  {
    title: "How I Turn Notes Into Educational Videos",
    slug: "how-i-turn-notes-into-educational-videos",
    excerpt:
      "A behind-the-scenes workflow for converting scattered study notes into concise videos with a real point of view.",
    coverImage: "",
    tags: ["YouTube", "Workflow", "Education"],
    featured: false,
    published: true,
    publishedAt: new Date("2026-01-06T12:00:00.000Z"),
    body: `# How I Turn Notes Into Educational Videos

The mistake I made early was treating every note like it deserved a full video. It does not. Notes are raw ore. Episodes need tension, structure, and a reason to exist.

## My current workflow

1. Capture every idea in a messy inbox.
2. Rewrite each idea as a question someone would actually search for.
3. Choose one transformation: what should the viewer understand or do after watching?
4. Build a three-act outline: setup, useful middle, earned takeaway.
5. Record before the script feels perfect.

The important part is compression. A good educational video should feel like someone respected your time.`,
  },
  {
    title: "Owning the Blog Instead of Renting Attention",
    slug: "owning-the-blog-instead-of-renting-attention",
    excerpt:
      "Why the Medium archive is becoming a self-hosted writing system that can grow with everything else.",
    coverImage: "",
    tags: ["Blogging", "Indie Web", "Strategy"],
    featured: false,
    published: true,
    publishedAt: new Date("2025-12-22T12:00:00.000Z"),
    body: `# Owning the Blog Instead of Renting Attention

Platforms are useful distribution channels, but they should not be the only home for long-form thinking. A personal site lets the archive become infrastructure.

## What changes

- Essays can link directly to videos, projects, and future products.
- Drafts can stay private until they are ready.
- Tags can evolve around my real interests instead of platform categories.
- The site can become a portfolio without pretending to be only one thing.

Medium helped me start. This site helps the work compound.`,
  },
  {
    title: "A Data Analyst Portfolio Can Be a Story Engine",
    slug: "a-data-analyst-portfolio-can-be-a-story-engine",
    excerpt:
      "A future-facing note on presenting dashboards, decisions, and business questions with more narrative weight.",
    coverImage: "",
    tags: ["Data", "Projects", "Career"],
    featured: false,
    published: true,
    publishedAt: new Date("2025-12-04T12:00:00.000Z"),
    body: `# A Data Analyst Portfolio Can Be a Story Engine

Dashboards are not the portfolio. Decisions are the portfolio. The dashboard is evidence.

When I add data projects here, each case study will answer four questions: what changed, what data mattered, what tradeoff appeared, and what decision became easier.

That framing keeps projects from becoming screenshots without consequence.`,
  },
];

export const seedMedia: SeedMedia[] = [
  {
    publicId: "why-not-001",
    kind: "video",
    title: "Why Not Start Before You Feel Ready?",
    description:
      "A first-principles episode about making the first move before motivation becomes another excuse.",
    embedUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
    thumbnail: "",
    platform: "YouTube",
    duration: "08:42",
    tags: ["Mindset", "Action"],
    episode: 1,
    featured: true,
    published: true,
    publishedAt: new Date("2026-01-14T12:00:00.000Z"),
  },
  {
    publicId: "notes-to-video",
    kind: "video",
    title: "Turning Messy Notes Into a Useful Lesson",
    description:
      "A practical breakdown of the planning system behind educational uploads.",
    embedUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
    thumbnail: "",
    platform: "YouTube",
    duration: "12:10",
    tags: ["Education", "Workflow"],
    episode: 2,
    featured: false,
    published: true,
    publishedAt: new Date("2026-01-09T12:00:00.000Z"),
  },
  {
    publicId: "pod-unknown-route",
    kind: "podcast",
    title: "The Unknown Route Is the Point",
    description:
      "A reflective audio conversation on choosing experiments before the outcome is obvious.",
    embedUrl: "https://open.spotify.com/embed/episode/7makk4oTQel546B0PZlDM5",
    thumbnail: "",
    platform: "Podcast",
    duration: "31:05",
    tags: ["Podcast", "Reflection"],
    episode: 1,
    featured: true,
    published: true,
    publishedAt: new Date("2026-01-03T12:00:00.000Z"),
  },
  {
    publicId: "pod-public-learning",
    kind: "podcast",
    title: "Learning in Public Without Performing Confidence",
    description:
      "A short episode about building credibility while still being honest about the messy middle.",
    embedUrl: "https://open.spotify.com/embed/episode/7makk4oTQel546B0PZlDM5",
    thumbnail: "",
    platform: "Podcast",
    duration: "24:18",
    tags: ["Podcast", "Learning"],
    episode: 2,
    featured: false,
    published: true,
    publishedAt: new Date("2025-12-18T12:00:00.000Z"),
  },
];

export const seedMerch: SeedMerch[] = [
  {
    title: "No Reason Hoodie",
    slug: "no-reason-hoodie",
    description:
      "Heavyweight midnight hoodie with a small front spark and oversized back print: no reason, why not.",
    image: "",
    status: "concept",
    price: "TBD",
    buyUrl: "",
    tags: ["Apparel", "Concept"],
    displayOrder: 1,
    published: true,
  },
  {
    title: "Ask Better Questions Notebook",
    slug: "ask-better-questions-notebook",
    description:
      "A lay-flat notebook concept for scripts, data questions, episode ideas, and project notes.",
    image: "",
    status: "soon",
    price: "TBD",
    buyUrl: "",
    tags: ["Stationery", "Soon"],
    displayOrder: 2,
    published: true,
  },
  {
    title: "Spark Sticker Sheet",
    slug: "spark-sticker-sheet",
    description:
      "A compact sticker set for laptops, notebooks, dashboards, and the corner of an unfinished idea.",
    image: "",
    status: "concept",
    price: "TBD",
    buyUrl: "",
    tags: ["Accessories", "Concept"],
    displayOrder: 3,
    published: true,
  },
];

export const seedProjects: SeedProject[] = [
  {
    title: "Creator Analytics Command Center",
    slug: "creator-analytics-command-center",
    problem:
      "Videos, essays, and podcasts create scattered signals across platforms that are hard to compare.",
    outcome:
      "A planned dashboard that tracks topic velocity, retention clues, publishing cadence, and audience questions in one editorial view.",
    body: `## Case-study direction

This future project will connect content performance to creative decisions. The goal is not vanity metrics; it is knowing what to make next with more confidence.

Potential stack: PostgreSQL, dbt-style modeling, dashboarding, and a narrative write-up that explains tradeoffs.`,
    image: "",
    externalUrl: "",
    tags: ["Data Analysis", "Creator Ops", "Dashboard"],
    featured: true,
    published: true,
    publishedAt: new Date("2026-01-01T12:00:00.000Z"),
  },
  {
    title: "Merch Demand Waitlist Model",
    slug: "merch-demand-waitlist-model",
    problem:
      "Early merch ideas need demand signals before money is spent on inventory or fulfillment.",
    outcome:
      "A future analysis of waitlist signups, concept preference, conversion intent, and drop timing.",
    body: `## Case-study direction

This project will treat merch as a measured experiment. Each concept can move from concept to soon to live only when the signal justifies the next step.`,
    image: "",
    externalUrl: "",
    tags: ["Experiments", "Merch", "Analytics"],
    featured: false,
    published: true,
    publishedAt: new Date("2025-12-15T12:00:00.000Z"),
  },
  {
    title: "Learning Path Gap Finder",
    slug: "learning-path-gap-finder",
    problem:
      "Educational content often answers isolated questions without showing what learners should do next.",
    outcome:
      "A concept for mapping comments, notes, and topic clusters into a backlog of lessons that fill real gaps.",
    body: `## Case-study direction

This project will combine qualitative tagging with simple analytics to reveal where a beginner gets stuck and which explanation should come next.`,
    image: "",
    externalUrl: "",
    tags: ["Education", "Research", "Data"],
    featured: false,
    published: true,
    publishedAt: new Date("2025-11-28T12:00:00.000Z"),
  },
];

export const operatingPrinciples = [
  "Bias toward visible experiments.",
  "Explain the messy middle, not only the polished ending.",
  "Use data to sharpen judgment, not replace it.",
  "Build flexible systems that can hold the next version of the work.",
];

export const originTimeline = [
  {
    year: "01",
    title: "Curiosity became uploads",
    text: "Educational videos started as a simple test: could a rough idea become useful for someone else?",
  },
  {
    year: "02",
    title: "Audio made room for nuance",
    text: "Podcast episodes capture the unscripted questions behind the polished lessons.",
  },
  {
    year: "03",
    title: "The archive moved home",
    text: "The blog shifts from rented platforms into a self-hosted system that can connect every branch.",
  },
  {
    year: "04",
    title: "Future branches stay open",
    text: "Merch, data projects, case studies, collaborations, and ideas that do not have names yet all get a door.",
  },
];

export const sectionDoors = [
  { label: "Read the essays", href: "/blog", kicker: "Blog" },
  { label: "Watch or listen", href: "/watch", kicker: "Video + pod" },
  { label: "Join the merch waitlist", href: "/merch", kicker: "Drops" },
  { label: "Scan project previews", href: "/projects", kicker: "Portfolio" },
];

export const dropPrinciples = [
  "No throwaway drops: every item needs a reason to exist.",
  "Concepts graduate only when waitlist signal and design quality line up.",
  "Small batches beat hype that creates waste.",
  "The phrase should feel useful, not like a billboard.",
];

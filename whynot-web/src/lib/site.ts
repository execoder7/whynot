export const site = {
  name: "Why Not",
  shortName: "WN",
  tagline: "Start because the only reason missing is permission.",
  description:
    "A personal brand for education videos, podcasts, essays, merch experiments, and future analytical projects built around the question: why not?",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@whynot.example",
  socials: [
    { label: "YouTube", href: "https://youtube.com/@whynot" },
    { label: "Medium", href: "https://medium.com/@whynot" },
    { label: "Podcast", href: "/watch?tab=podcast" },
    { label: "Studio", href: "/studio" },
  ],
  nav: [
    { label: "Blog", href: "/blog" },
    { label: "Watch", href: "/watch" },
    { label: "Merch", href: "/merch" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ],
} as const;

export type SiteNavItem = (typeof site.nav)[number];

import Link from "next/link";

import { NewsletterForm } from "@/components/newsletter-form";
import { marqueeItems, operatingPrinciples } from "@/lib/content";
import { getHomeContent } from "@/lib/data";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

const merchStatusLabel = {
  concept: "概念",
  soon: "Soon",
  live: "Live",
} as const;

export default async function HomePage() {
  const home = await getHomeContent();
  const featuredPost = home.featuredPost;
  const latestVideos = home.videos.slice(0, 3);
  const podcastStrip = home.podcasts.slice(0, 3);
  const editorialList = home.posts.filter((post) => post.slug !== featuredPost?.slug).slice(0, 4);
  const merchPreview = home.merch.slice(0, 3);
  const projectPreview = home.projects.slice(0, 3);

  return (
    <main>
      <section className="relative isolate overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="parallax-orb absolute left-[8%] top-24 size-64 rounded-full bg-rose-500/20 blur-3xl" />
        <div className="parallax-orb absolute right-[10%] top-16 size-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="parallax-orb absolute bottom-4 left-1/2 size-72 rounded-full bg-amber-300/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-amber-200 sm:inline-flex">
              Personal brand · education · audio · essays · experiments
            </p>
            <h1 className="stagger-title mt-8 text-[clamp(4.5rem,18vw,13rem)] font-black leading-[0.78] tracking-[-0.12em] text-white">
              {site.name.split("").map((letter, index) => (
                <span key={`${letter}-${index}`} style={{ animationDelay: `${index * 70}ms` }}>
                  {letter === " " ? "\u00a0" : letter}
                </span>
              ))}
            </h1>
            <p className="text-balance mt-8 max-w-2xl text-xl leading-9 text-slate-300 sm:text-2xl">
              When there is no good reason not to start, the question becomes the permission: <span className="spark-text font-black">why not?</span>
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/watch"
                className="rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-300 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.2em] text-slate-950 transition hover:scale-[1.02]"
              >
                Watch the latest
              </Link>
              <Link
                href="/blog"
                className="rounded-full border border-white/15 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.2em] text-white transition hover:border-indigo-300/70 hover:bg-indigo-300/10"
              >
                Read essays
              </Link>
            </div>
          </div>
          <div className="spark-border rounded-[2rem] bg-slate-950 p-1">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/50">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Current system</p>
              <div className="mt-6 grid gap-4">
                {[
                  ["YouTube", `${home.videos.length} video signals`],
                  ["Podcast", `${home.podcasts.length} audio threads`],
                  ["Essays", `${home.posts.length} self-hosted posts`],
                  ["Future", "merch + data projects ready"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-300">{label}</p>
                    <p className="mt-2 text-2xl font-black text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-white/10 bg-white/[0.03] py-4">
        <div className="marquee-track flex w-max gap-4 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="text-4xl font-black uppercase tracking-[-0.08em] text-white/10 sm:text-6xl">
              {item} <span className="spark-text">/</span>
            </span>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.3em] text-emerald-300">Latest videos</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">Education with momentum.</h2>
            </div>
            <Link href="/watch" className="text-sm font-black uppercase tracking-[0.24em] text-amber-200 hover:text-amber-100">
              Open watch hub →
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {latestVideos.map((video, index) => (
              <Link
                key={video.publicId}
                href={`/watch?v=${video.publicId}`}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:border-indigo-300/60"
              >
                <div className="grid aspect-video place-items-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 p-6">
                  <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-white">
                    Play {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">{video.duration}</p>
                  <h3 className="mt-3 text-2xl font-black leading-tight text-white group-hover:text-amber-100">{video.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">{video.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.85fr]">
          {featuredPost ? (
            <Link href={`/blog/${featuredPost.slug}`} className="group rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 transition hover:border-amber-300/60 sm:p-8">
              <p className="text-sm font-black uppercase tracking-[0.3em] text-amber-200">Featured essay</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl">{featuredPost.title}</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{featuredPost.excerpt}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span>{featuredPost.publishedAtLabel}</span>
                <span>·</span>
                <span>{featuredPost.readMinutes} min read</span>
                <span className="rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-300 px-4 py-2 font-black text-slate-950">Read now</span>
              </div>
            </Link>
          ) : null}
          <div className="rounded-[2.5rem] border border-white/10 bg-slate-950/60 p-4 sm:p-6">
            <p className="px-3 text-sm font-black uppercase tracking-[0.3em] text-slate-500">Editorial list</p>
            <div className="mt-4 grid gap-3">
              {editorialList.map((post, index) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="group grid grid-cols-[auto_1fr] gap-4 rounded-[1.5rem] p-3 transition hover:bg-white/10">
                  <span className="text-3xl font-black text-white/15">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-lg font-black text-white group-hover:text-amber-100">{post.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-slate-400">{post.excerpt}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-emerald-400/[0.03] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:flex-row lg:items-center">
          <div className="lg:w-80">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-emerald-300">Podcast strip</p>
            <h2 className="mt-2 text-3xl font-black text-white">Long-form questions.</h2>
          </div>
          <div className="grid flex-1 gap-3 md:grid-cols-3">
            {podcastStrip.map((podcast) => (
              <Link key={podcast.publicId} href={`/watch?v=${podcast.publicId}`} className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5 transition hover:border-emerald-300/60">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">Episode {podcast.episode}</p>
                <h3 className="mt-3 text-xl font-black text-white">{podcast.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{podcast.duration} · now playing link</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-rose-300">Merch teaser</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">Designed, not dumped.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Drops move through a status system: concept, soon, live. Until something earns the leap, the button stays honest.
            </p>
            <Link href="/merch" className="mt-8 inline-flex rounded-full border border-white/15 px-6 py-3 text-sm font-black uppercase tracking-[0.22em] text-white hover:border-rose-300/70 hover:bg-rose-300/10">
              See concepts
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {merchPreview.map((drop) => (
              <div key={drop.slug} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5">
                <div className="grid aspect-square place-items-center rounded-[1.5rem] bg-gradient-to-br from-slate-900 via-pink-950 to-amber-950">
                  <span className="text-5xl font-black text-white/20">WN</span>
                </div>
                <span className="mt-5 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.22em] text-amber-100">
                  {merchStatusLabel[drop.status]}
                </span>
                <h3 className="mt-3 text-xl font-black text-white">{drop.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-500/20 via-slate-950 to-violet-500/20 p-8 sm:p-12">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-indigo-200">Philosophy band</p>
          <div className="mt-8 grid gap-5 md:grid-cols-4">
            {operatingPrinciples.map((principle) => (
              <div key={principle} className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
                <p className="text-xl font-black leading-tight text-white">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.3em] text-indigo-300">Project previews</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">Data work can live here too.</h2>
            </div>
            <Link href="/projects" className="text-sm font-black uppercase tracking-[0.24em] text-indigo-200 hover:text-white">
              Open projects →
            </Link>
          </div>
          <div className="mt-10 grid gap-4">
            {projectPreview.map((project) => (
              <Link key={project.slug} href="/projects" className="group grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 transition hover:border-indigo-300/60 md:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-indigo-300">{project.tags.join(" / ")}</p>
                  <h3 className="mt-3 text-3xl font-black text-white group-hover:text-indigo-100">{project.title}</h3>
                </div>
                <p className="text-base leading-8 text-slate-300">{project.outcome}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 sm:p-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-amber-200">Newsletter CTA</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Get the next experiment.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Occasional notes on videos, essays, data projects, and the next thing that began with a shrug and became real.
            </p>
          </div>
          <div className="self-center">
            <NewsletterForm interests={["newsletter", "home"]} />
          </div>
        </div>
      </section>
    </main>
  );
}

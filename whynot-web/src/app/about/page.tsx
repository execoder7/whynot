import type { Metadata } from "next";
import Link from "next/link";

import { operatingPrinciples, originTimeline, sectionDoors } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "The origin story, principles, and doors into the Why Not universe.",
};

export default function AboutPage() {
  return (
    <main className="px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-amber-200">About</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h1 className="text-balance text-5xl font-black tracking-tight text-white sm:text-7xl">
            {site.name} is a question disguised as a brand.
          </h1>
          <p className="text-lg leading-8 text-slate-300">
            It points to the moment when you have no dramatic reason to begin, but no honest reason to avoid beginning either.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <section className="rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-rose-500/15 via-slate-950 to-amber-300/10 p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-rose-200">Origin story</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white">Start small. Make it visible. Keep the door open.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              The site is intentionally flexible: a personal brand can be a blog, a media hub, a store, a project archive, and a launchpad for things that do not exist yet.
            </p>
          </section>
          <section className="grid gap-4">
            {originTimeline.map((item) => (
              <div key={item.title} className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 sm:grid-cols-[auto_1fr]">
                <span className="text-5xl font-black tracking-[-0.12em] text-white/15">{item.year}</span>
                <span>
                  <h3 className="text-2xl font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-base leading-7 text-slate-300">{item.text}</p>
                </span>
              </div>
            ))}
          </section>
        </div>

        <section className="mt-14 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-indigo-300">Operating principles</p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {operatingPrinciples.map((principle) => (
              <p key={principle} className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5 text-xl font-black leading-tight text-white">
                {principle}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-500">Navigation doors</p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {sectionDoors.map((door) => (
              <Link key={door.href} href={door.href} className="group rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 transition hover:-translate-y-1 hover:border-amber-300/60">
                <p className="text-xs font-black uppercase tracking-[0.24em] text-amber-200">{door.kicker}</p>
                <h2 className="mt-4 text-2xl font-black text-white group-hover:text-amber-100">{door.label}</h2>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

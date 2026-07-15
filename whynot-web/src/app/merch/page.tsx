import type { Metadata } from "next";
import Link from "next/link";

import { NewsletterForm } from "@/components/newsletter-form";
import { dropPrinciples } from "@/lib/content";
import { getMerchDrops } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Merch",
  description: "Coming-soon Why Not merch concepts, waitlist, and drop principles.",
};

const statusLabel = {
  concept: "概念",
  soon: "Soon",
  live: "Live",
} as const;

export default async function MerchPage() {
  const drops = await getMerchDrops();

  return (
    <main className="px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-rose-300">Merch lab</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h1 className="text-balance text-5xl font-black tracking-tight text-white sm:text-7xl">
            Drops should earn the right to exist.
          </h1>
          <p className="text-lg leading-8 text-slate-300">
            Concepts move from <span className="text-amber-200">概念</span> to soon to live. The card button changes when a drop is ready to buy.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {drops.map((drop) => {
            const isLive = drop.status === "live" && drop.buyUrl;
            return (
              <article key={drop.slug} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5">
                <div className="grid aspect-square place-items-center rounded-[1.5rem] bg-gradient-to-br from-slate-900 via-pink-950 to-amber-950">
                  <div className="text-center">
                    <p className="text-6xl font-black tracking-[-0.12em] text-white/20">WN</p>
                    <p className="mt-2 text-xs font-black uppercase tracking-[0.24em] text-white/30">{drop.slug}</p>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.22em] text-amber-100">
                    {statusLabel[drop.status]}
                  </span>
                  <span className="text-sm font-bold text-slate-400">{drop.price || "TBD"}</span>
                </div>
                <h2 className="mt-4 text-2xl font-black text-white">{drop.title}</h2>
                <p className="mt-3 min-h-24 text-sm leading-7 text-slate-300">{drop.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {drop.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>
                {isLive ? (
                  <Link href={drop.buyUrl} className="mt-6 inline-flex w-full justify-center rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-300 px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-slate-950">
                    Buy
                  </Link>
                ) : (
                  <a href="#waitlist" className="mt-6 inline-flex w-full justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-white hover:border-rose-300/70 hover:bg-rose-300/10">
                    Notify me
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-500">Drop principles</p>
            <div className="mt-6 grid gap-3">
              {dropPrinciples.map((principle) => (
                <p key={principle} className="rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-4 text-base font-bold leading-7 text-white">
                  {principle}
                </p>
              ))}
            </div>
          </section>
          <section id="waitlist" className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-rose-500/20 via-slate-950 to-amber-300/10 p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-amber-200">Waitlist</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white">Get the first drop signal.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Add your email once. Duplicate-safe capture keeps the waitlist clean and updates your interests when you return.
            </p>
            <div className="mt-8">
              <NewsletterForm source="merch" interests={["merch", "drop-waitlist"]} buttonLabel="Join waitlist" />
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

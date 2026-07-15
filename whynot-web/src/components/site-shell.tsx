import Link from "next/link";

import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label="Why Not home">
          <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-rose-400 via-pink-500 to-amber-300 text-sm font-black text-slate-950 shadow-[0_0_40px_rgba(251,113,133,0.35)] transition-transform group-hover:rotate-6">
            {site.shortName}
          </span>
          <span>
            <span className="block text-sm font-semibold uppercase tracking-[0.32em] text-white">
              {site.name}
            </span>
            <span className="hidden text-xs text-slate-400 sm:block">{site.tagline}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/studio"
          className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-amber-300/70 hover:bg-amber-300/10"
        >
          Studio
        </Link>
      </div>
      <div className="flex gap-2 overflow-x-auto border-t border-white/5 px-4 py-3 md:hidden">
        {site.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-full bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.4em] text-amber-200">{site.name}</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-black tracking-tight text-white sm:text-5xl">
            The archive for experiments that start with “why not?”
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">{site.description}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-slate-500">Navigate</p>
            <div className="mt-4 grid gap-3">
              {site.nav.map((item) => (
                <Link key={item.href} href={item.href} className="text-slate-300 hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-slate-500">Social</p>
            <div className="mt-4 grid gap-3">
              {site.socials.map((item) => (
                <Link key={item.label} href={item.href} className="text-slate-300 hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

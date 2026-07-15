import type { Metadata } from "next";
import Link from "next/link";

import { MarkdownContent } from "@/components/markdown-content";
import { getPublishedProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description: "Future Why Not data analyst and professional project case-study previews.",
};

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <main className="px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-indigo-300">Projects</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h1 className="text-balance text-5xl font-black tracking-tight text-white sm:text-7xl">
            Oversized case-study rows for whatever comes next.
          </h1>
          <p className="text-lg leading-8 text-slate-300">
            Data analysis, creator operations, experiments, collaborations, or professional work can be added from Studio without changing the site structure.
          </p>
        </div>

        <div className="mt-12 grid gap-6">
          {projects.map((project, index) => (
            <article key={project.slug} className="grid gap-6 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-[0.55fr_1fr]">
              <div className="rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-slate-950 to-violet-500/20 p-6">
                <p className="text-6xl font-black tracking-[-0.12em] text-white/10">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-8 text-4xl font-black tracking-tight text-white">{project.title}</h2>
                <p className="mt-4 text-sm font-semibold text-slate-500">{project.publishedAtLabel}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-bold text-indigo-100">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.externalUrl ? (
                  <Link href={project.externalUrl} className="mt-8 inline-flex rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-white">
                    External link
                  </Link>
                ) : null}
              </div>
              <div className="grid gap-5">
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-rose-300">Problem</p>
                  <p className="mt-3 text-lg leading-8 text-slate-200">{project.problem}</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-emerald-300">Outcome</p>
                  <p className="mt-3 text-lg leading-8 text-slate-200">{project.outcome}</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/60 p-5">
                  <MarkdownContent source={project.body} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

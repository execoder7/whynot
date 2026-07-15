import type { Metadata } from "next";
import Link from "next/link";

import { collectTags, getPublishedPosts } from "@/lib/data";
import { firstParam } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description: "Self-hosted Why Not essays, notes, and field reports.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const activeTag = firstParam(params.tag);
  const allPosts = await getPublishedPosts();
  const tags = collectTags(allPosts);
  const posts = activeTag
    ? allPosts.filter((post) => post.tags.some((tag) => tag.toLowerCase() === activeTag.toLowerCase()))
    : allPosts;

  return (
    <main className="px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-amber-200">Self-hosted blog</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h1 className="text-balance text-5xl font-black tracking-tight text-white sm:text-7xl">
            Essays for the ideas that need more than a caption.
          </h1>
          <p className="text-lg leading-8 text-slate-300">
            Markdown-powered posts with tags, reading time, covers, related rails, and a draft workflow in Studio.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          <Link
            href="/blog"
            className={`rounded-full px-4 py-2 text-sm font-bold transition ${
              !activeTag ? "bg-white text-slate-950" : "border border-white/10 text-slate-300 hover:bg-white/10"
            }`}
          >
            All
          </Link>
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                activeTag?.toLowerCase() === tag.toLowerCase()
                  ? "bg-gradient-to-r from-rose-400 via-pink-500 to-amber-300 text-slate-950"
                  : "border border-white/10 text-slate-300 hover:bg-white/10"
              }`}
            >
              {tag}
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition hover:-translate-y-1 hover:border-amber-300/60"
            >
              <div className="grid min-h-56 place-items-center bg-gradient-to-br from-slate-900 via-indigo-950 to-rose-950 p-8">
                <span className="text-7xl font-black tracking-[-0.12em] text-white/15">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="mt-5 text-3xl font-black leading-tight text-white group-hover:text-amber-100">{post.title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-300">{post.excerpt}</p>
                <p className="mt-6 text-sm font-semibold text-slate-500">
                  {post.publishedAtLabel} · {post.readMinutes} min read
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

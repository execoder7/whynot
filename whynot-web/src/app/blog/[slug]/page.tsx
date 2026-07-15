import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CopyLinkButton } from "@/components/copy-link-button";
import { MarkdownContent } from "@/components/markdown-content";
import { getPostBySlug, getRelatedPosts } from "@/lib/data";

export const dynamic = "force-dynamic";

type BlogPostProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Essay not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = await getRelatedPosts(post.slug, post.tags);

  return (
    <main className="px-4 py-16 sm:px-6 lg:px-8">
      <article className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div>
          <Link href="/blog" className="text-sm font-black uppercase tracking-[0.24em] text-amber-200 hover:text-amber-100">
            ← Back to essays
          </Link>
          <header className="mt-10 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 sm:p-10">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`} className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-slate-300 hover:bg-white/10">
                  {tag}
                </Link>
              ))}
            </div>
            <h1 className="mt-6 text-balance text-5xl font-black tracking-tight text-white sm:text-7xl">{post.title}</h1>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-slate-300">{post.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
              <span>{post.publishedAtLabel}</span>
              <span>·</span>
              <span>{post.readMinutes} min read</span>
              <CopyLinkButton />
            </div>
          </header>
          <div className="mt-10 rounded-[2.5rem] border border-white/10 bg-slate-950/50 p-6 sm:p-10">
            <MarkdownContent source={post.body} />
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-500">Related posts</p>
            <div className="mt-5 grid gap-3">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4 transition hover:border-amber-300/50">
                  <p className="text-xs font-semibold text-slate-500">{item.readMinutes} min read</p>
                  <h2 className="mt-2 text-lg font-black leading-tight text-white">{item.title}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-400">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </article>
    </main>
  );
}

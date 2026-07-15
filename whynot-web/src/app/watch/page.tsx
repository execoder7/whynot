import type { Metadata } from "next";

import { WatchHub, type WatchHubItem } from "@/components/watch-hub";
import { getPublishedMedia } from "@/lib/data";
import { firstParam } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Watch",
  description: "Combined Why Not video and podcast hub with deep links and now-playing state.",
};

export default async function WatchPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const media = await getPublishedMedia();
  const rawTab = firstParam(params.tab);
  const initialTab = rawTab === "video" || rawTab === "podcast" || rawTab === "all" ? rawTab : "all";
  const initialId = firstParam(params.v);
  const items: WatchHubItem[] = media.map((item) => ({
    id: item.id,
    publicId: item.publicId,
    kind: item.kind,
    title: item.title,
    description: item.description,
    embedUrl: item.embedUrl,
    thumbnail: item.thumbnail,
    platform: item.platform,
    duration: item.duration,
    tags: item.tags,
    episode: item.episode,
    featured: item.featured,
    publishedAtIso: item.publishedAtIso,
    publishedAtLabel: item.publishedAtLabel,
  }));

  return (
    <main className="px-4 py-16 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-emerald-300">Watch / listen</p>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <h1 className="text-balance text-5xl font-black tracking-tight text-white sm:text-7xl">
            One hub for videos, podcast episodes, and every deep link.
          </h1>
          <p className="text-lg leading-8 text-slate-300">
            Cards across the site point here with <code className="rounded bg-white/10 px-2 py-1 text-emerald-200">/watch?v=ID</code>, keeping the now-playing state shareable.
          </p>
        </div>
        <div className="mt-12">
          <WatchHub items={items} initialId={initialId} initialTab={initialTab} />
        </div>
      </section>
    </main>
  );
}

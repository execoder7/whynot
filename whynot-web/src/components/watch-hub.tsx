"use client";

import { useMemo, useState } from "react";

export type WatchHubItem = {
  id: number;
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
  publishedAtIso: string;
  publishedAtLabel: string;
};

type WatchTab = "all" | "video" | "podcast";

export function WatchHub({
  items,
  initialId,
  initialTab = "all",
}: {
  items: WatchHubItem[];
  initialId?: string;
  initialTab?: WatchTab;
}) {
  const safeInitialTab: WatchTab = ["all", "video", "podcast"].includes(initialTab) ? initialTab : "all";
  const initialItem = items.find((item) => item.publicId === initialId) ?? items[0];
  const [activeId, setActiveId] = useState(initialItem?.publicId ?? "");
  const [tab, setTab] = useState<WatchTab>(safeInitialTab);

  const active = items.find((item) => item.publicId === activeId) ?? items[0];
  const filtered = useMemo(
    () => (tab === "all" ? items : items.filter((item) => item.kind === tab)),
    [items, tab],
  );

  function updateUrl(nextId: string, nextTab: WatchTab) {
    const params = new URLSearchParams();
    if (nextId) params.set("v", nextId);
    if (nextTab !== "all") params.set("tab", nextTab);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `/watch?${query}` : "/watch");
  }

  function selectItem(item: WatchHubItem) {
    setActiveId(item.publicId);
    updateUrl(item.publicId, tab);
  }

  function selectTab(nextTab: WatchTab) {
    setTab(nextTab);
    updateUrl(active?.publicId ?? "", nextTab);
  }

  if (!active) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center text-slate-300">
        Nothing has been published yet. Seed the archive or add a media item in Studio.
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 shadow-2xl shadow-slate-950/50">
        <div className="relative aspect-video bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950">
          {active.embedUrl ? (
            <iframe
              title={active.title}
              src={active.embedUrl}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              <p className="max-w-sm text-2xl font-black text-white">Embed URL coming soon</p>
            </div>
          )}
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">
            <span className="rounded-full bg-emerald-400/10 px-3 py-1">Now playing</span>
            <span>{active.kind}</span>
            <span>{active.duration}</span>
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-5xl">{active.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-300">{active.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {active.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <aside className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4">
        <div className="grid grid-cols-3 gap-2 rounded-full bg-slate-950/80 p-1">
          {(["all", "video", "podcast"] as WatchTab[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => selectTab(option)}
              className={`rounded-full px-3 py-2 text-xs font-black uppercase tracking-[0.2em] transition ${
                tab === option
                  ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="mt-4 grid max-h-[720px] gap-3 overflow-y-auto pr-1">
          {filtered.map((item) => (
            <button
              key={item.publicId}
              type="button"
              onClick={() => selectItem(item)}
              className={`group rounded-[1.5rem] border p-4 text-left transition ${
                item.publicId === active.publicId
                  ? "border-emerald-300/60 bg-emerald-300/10"
                  : "border-white/10 bg-slate-950/60 hover:border-indigo-300/50 hover:bg-white/10"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-slate-300">
                  {item.kind} · {item.episode.toString().padStart(2, "0")}
                </span>
                <span className="text-xs text-slate-500">{item.duration}</span>
              </div>
              <h3 className="mt-3 text-lg font-black leading-tight text-white group-hover:text-amber-100">{item.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">{item.description}</p>
              <p className="mt-3 text-xs font-semibold text-slate-500">{item.publishedAtLabel}</p>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

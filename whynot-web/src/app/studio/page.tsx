import type { Metadata } from "next";
import { cookies } from "next/headers";

import { deleteContent, loginStudio, logoutStudio, saveContent, seedStudioContent } from "@/app/studio/actions";
import { getStudioData } from "@/lib/data";
import { isValidStudioToken, studioCookieName } from "@/lib/studio-auth";
import { toDateInput } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio",
  robots: {
    index: false,
    follow: false,
  },
};

type Field = {
  name: string;
  label: string;
  type: "text" | "url" | "number" | "date" | "textarea" | "markdown" | "tags" | "checkbox" | "select";
  placeholder?: string;
  help?: string;
  options?: { label: string; value: string }[];
};

type CollectionConfig = {
  key: "posts" | "media" | "merch" | "projects";
  label: string;
  description: string;
  fields: Field[];
};

const collectionConfigs: CollectionConfig[] = [
  {
    key: "posts",
    label: "Essays",
    description: "Markdown posts with tags, covers, reading time, featured and draft/published controls.",
    fields: [
      { name: "title", label: "Title", type: "text", placeholder: "The essay title" },
      { name: "slug", label: "Slug", type: "text", help: "Leave blank to auto-generate a unique slug." },
      { name: "excerpt", label: "Excerpt", type: "textarea", placeholder: "Short summary for cards and metadata." },
      { name: "body", label: "Markdown body", type: "markdown", placeholder: "# Start writing..." },
      { name: "coverImage", label: "Cover image URL", type: "url", help: "Optional. Empty cards use a brand gradient." },
      { name: "tags", label: "Tags", type: "tags", placeholder: "Philosophy, Build Log" },
      { name: "publishedAt", label: "Publish date", type: "date" },
      { name: "featured", label: "Feature on home", type: "checkbox" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
  },
  {
    key: "media",
    label: "Videos + podcasts",
    description: "Embeddable video and audio cards. Public IDs power /watch?v=ID deep links everywhere.",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "publicId", label: "Public ID", type: "text", help: "Leave blank to auto-generate a unique watch ID." },
      {
        name: "kind",
        label: "Kind",
        type: "select",
        options: [
          { label: "Video", value: "video" },
          { label: "Podcast", value: "podcast" },
        ],
      },
      { name: "description", label: "Description", type: "textarea" },
      { name: "embedUrl", label: "Embed URL", type: "url", placeholder: "https://www.youtube.com/embed/..." },
      { name: "thumbnail", label: "Thumbnail URL", type: "url" },
      { name: "platform", label: "Platform", type: "text", placeholder: "YouTube, Spotify, Apple Podcasts" },
      { name: "duration", label: "Duration", type: "text", placeholder: "08:42" },
      { name: "episode", label: "Episode number", type: "number" },
      { name: "tags", label: "Tags", type: "tags" },
      { name: "publishedAt", label: "Publish date", type: "date" },
      { name: "featured", label: "Featured", type: "checkbox" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
  },
  {
    key: "merch",
    label: "Merch drops",
    description: "Concept cards with status logic: 概念 to soon to live, swapping notify buttons for buy links.",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text", help: "Leave blank to auto-generate a unique slug." },
      { name: "description", label: "Description", type: "textarea" },
      { name: "image", label: "Image URL", type: "url" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { label: "概念 / concept", value: "concept" },
          { label: "Soon", value: "soon" },
          { label: "Live", value: "live" },
        ],
      },
      { name: "price", label: "Price", type: "text", placeholder: "$48 or TBD" },
      { name: "buyUrl", label: "Buy URL", type: "url", help: "Used only when status is live." },
      { name: "displayOrder", label: "Display order", type: "number" },
      { name: "tags", label: "Tags", type: "tags" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
  },
  {
    key: "projects",
    label: "Projects",
    description: "Oversized case-study rows for future data analyst or professional work.",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "slug", label: "Slug", type: "text", help: "Leave blank to auto-generate a unique slug." },
      { name: "problem", label: "Problem", type: "textarea" },
      { name: "outcome", label: "Outcome", type: "textarea" },
      { name: "body", label: "Case-study Markdown", type: "markdown" },
      { name: "image", label: "Image URL", type: "url" },
      { name: "externalUrl", label: "External URL", type: "url" },
      { name: "tags", label: "Tags", type: "tags" },
      { name: "publishedAt", label: "Publish date", type: "date" },
      { name: "featured", label: "Featured", type: "checkbox" },
      { name: "published", label: "Published", type: "checkbox" },
    ],
  },
];

type StudioItem = Record<string, unknown> & { id?: number; title?: string; slug?: string; publicId?: string };

type StudioPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function firstMessage(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function valueForField(item: StudioItem | undefined, field: Field) {
  const value = item?.[field.name];

  if (value == null) {
    return field.type === "date" ? toDateInput(new Date()) : "";
  }

  if (field.type === "tags" && Array.isArray(value)) {
    return value.join(", ");
  }

  if (field.type === "date") {
    return toDateInput(value instanceof Date || typeof value === "string" ? value : new Date());
  }

  return String(value);
}

function StudioField({ field, item }: { field: Field; item?: StudioItem }) {
  const baseClass = "w-full rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-amber-300/60 focus:ring-4 focus:ring-amber-300/10";

  if (field.type === "checkbox") {
    return (
      <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm font-bold text-slate-200">
        <input name={field.name} type="checkbox" defaultChecked={Boolean(item?.[field.name])} className="size-5 rounded border-white/20 bg-slate-950 accent-emerald-400" />
        {field.label}
      </label>
    );
  }

  return (
    <label className="grid gap-2">
      <span className="text-xs font-black uppercase tracking-[0.22em] text-slate-500">{field.label}</span>
      {field.type === "textarea" || field.type === "markdown" ? (
        <textarea
          name={field.name}
          rows={field.type === "markdown" ? 12 : 4}
          defaultValue={valueForField(item, field)}
          placeholder={field.placeholder}
          className={baseClass}
        />
      ) : field.type === "select" ? (
        <select name={field.name} defaultValue={valueForField(item, field) || field.options?.[0]?.value} className={baseClass}>
          {field.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          name={field.name}
          type={field.type === "tags" ? "text" : field.type}
          defaultValue={valueForField(item, field)}
          placeholder={field.placeholder}
          className={baseClass}
        />
      )}
      {field.help ? <span className="text-xs leading-5 text-slate-500">{field.help}</span> : null}
    </label>
  );
}

function ContentForm({ config, item }: { config: CollectionConfig; item?: StudioItem }) {
  return (
    <form action={saveContent} className="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-950/60 p-5">
      <input type="hidden" name="collection" value={config.key} />
      {item?.id ? <input type="hidden" name="id" value={item.id} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        {config.fields.map((field) => (
          <div key={field.name} className={field.type === "markdown" || field.type === "textarea" ? "md:col-span-2" : ""}>
            <StudioField field={field} item={item} />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
        <button type="submit" className="rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-300 px-6 py-3 text-sm font-black uppercase tracking-[0.2em] text-slate-950">
          {item?.id ? "Save changes" : "Create"}
        </button>
      </div>
    </form>
  );
}

function DeleteForm({ collection, id }: { collection: CollectionConfig["key"]; id: number }) {
  return (
    <form action={deleteContent} className="mt-3">
      <input type="hidden" name="collection" value={collection} />
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="rounded-full border border-rose-300/30 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-rose-200 hover:bg-rose-500/10">
        Delete
      </button>
    </form>
  );
}

function LoginPanel({ error, status }: { error?: string; status?: string }) {
  return (
    <main className="grid min-h-[70vh] place-items-center px-4 py-16 sm:px-6 lg:px-8">
      <section className="w-full max-w-xl rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-slate-950/50 sm:p-8">
        <p className="text-sm font-black uppercase tracking-[0.35em] text-amber-200">Creator studio</p>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">Passcode required.</h1>
        <p className="mt-4 text-base leading-7 text-slate-300">
          Set <code className="rounded bg-white/10 px-2 py-1 text-amber-100">STUDIO_PASSCODE</code> in the environment to change access.
        </p>
        {error ? <p className="mt-5 rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-100">Error: {error}</p> : null}
        {status ? <p className="mt-5 rounded-2xl bg-emerald-500/10 p-4 text-sm text-emerald-100">{status}</p> : null}
        <form action={loginStudio} className="mt-8 grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="sr-only" htmlFor="passcode">
            Studio passcode
          </label>
          <input
            id="passcode"
            name="passcode"
            type="password"
            required
            placeholder="Enter passcode"
            className="min-h-12 rounded-full border border-white/10 bg-slate-950/80 px-5 text-sm text-white outline-none focus:border-amber-300/70 focus:ring-4 focus:ring-amber-300/10"
          />
          <button type="submit" className="min-h-12 rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-300 px-6 text-sm font-black text-slate-950">
            Unlock
          </button>
        </form>
      </section>
    </main>
  );
}

export default async function StudioPage({ searchParams }: StudioPageProps) {
  const params = (await searchParams) ?? {};
  const status = firstMessage(params.status);
  const error = firstMessage(params.error);
  const cookieStore = await cookies();
  const unlocked = isValidStudioToken(cookieStore.get(studioCookieName)?.value);

  if (!unlocked) {
    return <LoginPanel error={error} status={status} />;
  }

  const data = await getStudioData();
  const itemsByCollection = {
    posts: data.posts as StudioItem[],
    media: data.media as StudioItem[],
    merch: data.merch as StudioItem[],
    projects: data.projects as StudioItem[],
  };

  return (
    <main className="px-4 py-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="grid gap-6 rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-emerald-300">Studio</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">Run the whole archive.</h1>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {data.ready ? "Database connected." : "Tables are not ready yet. Push the Drizzle schema, then seed content."} {data.subscribersCount} subscriber records captured.
            </p>
            {status ? <p className="mt-4 rounded-2xl bg-emerald-500/10 p-3 text-sm text-emerald-100">Status: {status}</p> : null}
            {error ? <p className="mt-4 rounded-2xl bg-rose-500/10 p-3 text-sm text-rose-100">Error: {error}</p> : null}
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <form action={seedStudioContent}>
              <button type="submit" className="rounded-full border border-emerald-300/30 px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-emerald-100 hover:bg-emerald-400/10">
                Seed sample content
              </button>
            </form>
            <form action={logoutStudio}>
              <button type="submit" className="rounded-full border border-white/15 px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-white hover:bg-white/10">
                Lock studio
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 grid gap-8">
          {collectionConfigs.map((config) => {
            const items = itemsByCollection[config.key];
            return (
              <section key={config.key} className="rounded-[2.5rem] border border-white/10 bg-white/[0.03] p-4 sm:p-6">
                <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">{items.length} records</p>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-white">{config.label}</h2>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{config.description}</p>
                  </div>
                </div>

                <details className="rounded-[2rem] border border-dashed border-white/15 bg-slate-950/40 p-4" open={items.length === 0}>
                  <summary className="cursor-pointer text-sm font-black uppercase tracking-[0.22em] text-amber-200">Create new {config.label}</summary>
                  <div className="mt-4">
                    <ContentForm config={config} />
                  </div>
                </details>

                <div className="mt-5 grid gap-4">
                  {items.map((item) => (
                    <details key={item.id} className="rounded-[2rem] border border-white/10 bg-slate-950/50 p-4">
                      <summary className="cursor-pointer list-none">
                        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                          <div>
                            <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">ID {item.id}</p>
                            <h3 className="mt-1 text-2xl font-black text-white">{item.title ?? item.slug ?? item.publicId ?? "Untitled"}</h3>
                          </div>
                          <p className="text-sm font-semibold text-slate-400">Click to edit</p>
                        </div>
                      </summary>
                      <div className="mt-5">
                        <ContentForm config={config} item={item} />
                        {item.id ? <DeleteForm collection={config.key} id={item.id} /> : null}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </main>
  );
}

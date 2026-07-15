import { asc, count, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import { mediaItems, merchDrops, posts, projects, subscribers } from "@/db/schema";
import { seedMedia, seedMerch, seedPosts, seedProjects } from "@/lib/content";
import { arraysOverlap, formatDate, readingTime } from "@/lib/utils";

export type MediaKind = "video" | "podcast";
export type MerchStatus = "concept" | "soon" | "live";

type PostLike = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  coverImage: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  publishedAt: Date;
};

type MediaLike = {
  id: number;
  publicId: string;
  kind: MediaKind;
  title: string;
  description: string;
  embedUrl: string;
  thumbnail: string;
  platform: string;
  duration: string;
  tags: string[];
  episode: number;
  featured: boolean;
  published: boolean;
  publishedAt: Date;
};

type MerchLike = {
  id: number;
  title: string;
  slug: string;
  description: string;
  image: string;
  status: MerchStatus;
  price: string;
  buyUrl: string;
  tags: string[];
  displayOrder: number;
  published: boolean;
};

type ProjectLike = {
  id: number;
  title: string;
  slug: string;
  problem: string;
  outcome: string;
  body: string;
  image: string;
  externalUrl: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  publishedAt: Date;
};

export type PostView = PostLike & {
  publishedAtIso: string;
  publishedAtLabel: string;
  readMinutes: number;
};

export type MediaView = MediaLike & {
  publishedAtIso: string;
  publishedAtLabel: string;
};

export type MerchView = MerchLike;
export type ProjectView = ProjectLike & {
  publishedAtIso: string;
  publishedAtLabel: string;
};

function fallbackPosts() {
  return seedPosts.map((post, index) =>
    toPostView({ id: index + 1, ...post }),
  );
}

function fallbackMedia() {
  return seedMedia.map((item, index) =>
    toMediaView({ id: index + 1, ...item }),
  );
}

function fallbackMerch() {
  return seedMerch.map((item, index) =>
    toMerchView({ id: index + 1, ...item }),
  );
}

function fallbackProjects() {
  return seedProjects.map((project, index) =>
    toProjectView({ id: index + 1, ...project }),
  );
}

function toPostView(post: PostLike): PostView {
  return {
    ...post,
    coverImage: post.coverImage ?? "",
    tags: post.tags ?? [],
    publishedAtIso: post.publishedAt.toISOString(),
    publishedAtLabel: formatDate(post.publishedAt),
    readMinutes: readingTime(post.body),
  };
}

function toMediaView(item: MediaLike): MediaView {
  return {
    ...item,
    thumbnail: item.thumbnail ?? "",
    tags: item.tags ?? [],
    publishedAtIso: item.publishedAt.toISOString(),
    publishedAtLabel: formatDate(item.publishedAt),
  };
}

function toMerchView(item: MerchLike): MerchView {
  return {
    ...item,
    image: item.image ?? "",
    tags: item.tags ?? [],
  };
}

function toProjectView(project: ProjectLike): ProjectView {
  return {
    ...project,
    image: project.image ?? "",
    tags: project.tags ?? [],
    publishedAtIso: project.publishedAt.toISOString(),
    publishedAtLabel: formatDate(project.publishedAt),
  };
}

export async function getPublishedPosts() {
  try {
    const rows = await db
      .select()
      .from(posts)
      .where(eq(posts.published, true))
      .orderBy(desc(posts.publishedAt));

    if (rows.length > 0) {
      return rows.map(toPostView);
    }
  } catch {
    return fallbackPosts();
  }

  return fallbackPosts();
}

export async function getPostBySlug(slug: string) {
  try {
    const [row] = await db
      .select()
      .from(posts)
      .where(eq(posts.slug, slug))
      .limit(1);

    if (row?.published) {
      return toPostView(row);
    }
  } catch {
    return fallbackPosts().find((post) => post.slug === slug) ?? null;
  }

  return fallbackPosts().find((post) => post.slug === slug) ?? null;
}

export async function getRelatedPosts(slug: string, tags: string[]) {
  const allPosts = await getPublishedPosts();
  return allPosts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => {
      const aRelated = arraysOverlap(a.tags, tags) ? 0 : 1;
      const bRelated = arraysOverlap(b.tags, tags) ? 0 : 1;
      return aRelated - bRelated;
    })
    .slice(0, 3);
}

export async function getPublishedMedia() {
  try {
    const rows = await db
      .select()
      .from(mediaItems)
      .where(eq(mediaItems.published, true))
      .orderBy(desc(mediaItems.publishedAt));

    if (rows.length > 0) {
      return rows.map(toMediaView);
    }
  } catch {
    return fallbackMedia();
  }

  return fallbackMedia();
}

export async function getMerchDrops() {
  try {
    const rows = await db
      .select()
      .from(merchDrops)
      .where(eq(merchDrops.published, true))
      .orderBy(asc(merchDrops.displayOrder), asc(merchDrops.title));

    if (rows.length > 0) {
      return rows.map(toMerchView);
    }
  } catch {
    return fallbackMerch();
  }

  return fallbackMerch();
}

export async function getPublishedProjects() {
  try {
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.published, true))
      .orderBy(desc(projects.publishedAt));

    if (rows.length > 0) {
      return rows.map(toProjectView);
    }
  } catch {
    return fallbackProjects();
  }

  return fallbackProjects();
}

export async function getHomeContent() {
  const [postList, mediaList, merchList, projectList] = await Promise.all([
    getPublishedPosts(),
    getPublishedMedia(),
    getMerchDrops(),
    getPublishedProjects(),
  ]);

  return {
    posts: postList,
    featuredPost: postList.find((post) => post.featured) ?? postList[0],
    media: mediaList,
    videos: mediaList.filter((item) => item.kind === "video"),
    podcasts: mediaList.filter((item) => item.kind === "podcast"),
    merch: merchList,
    projects: projectList,
  };
}

export async function getStudioData() {
  try {
    const [postRows, mediaRows, merchRows, projectRows, subscriberCountRows] = await Promise.all([
      db.select().from(posts).orderBy(desc(posts.updatedAt)),
      db.select().from(mediaItems).orderBy(desc(mediaItems.updatedAt)),
      db.select().from(merchDrops).orderBy(asc(merchDrops.displayOrder), desc(merchDrops.updatedAt)),
      db.select().from(projects).orderBy(desc(projects.updatedAt)),
      db.select({ value: count() }).from(subscribers),
    ]);

    return {
      posts: postRows,
      media: mediaRows,
      merch: merchRows,
      projects: projectRows,
      subscribersCount: Number(subscriberCountRows[0]?.value ?? 0),
      ready: true,
    };
  } catch {
    return {
      posts: [],
      media: [],
      merch: [],
      projects: [],
      subscribersCount: 0,
      ready: false,
    };
  }
}

export function collectTags(postsToScan: PostView[]) {
  return [...new Set(postsToScan.flatMap((post) => post.tags))].sort((a, b) => a.localeCompare(b));
}

"use server";

import { and, eq, ne } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { mediaItems, merchDrops, posts, projects } from "@/db/schema";
import { seedContent } from "@/lib/seed";
import {
  getStudioPasscode,
  getStudioToken,
  isValidStudioToken,
  studioCookieName,
} from "@/lib/studio-auth";
import { makePublicId, parseTags, slugify } from "@/lib/utils";

const collectionKeys = ["posts", "media", "merch", "projects"] as const;
type CollectionKey = (typeof collectionKeys)[number];

function readString(formData: FormData, key: string, fallback = "") {
  const value = formData.get(key);
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function readBody(formData: FormData, key: string, fallback = "") {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : fallback;
}

function readBoolean(formData: FormData, key: string) {
  const value = formData.get(key);
  return value === "on" || value === "true";
}

function readInteger(formData: FormData, key: string, fallback = 0) {
  const value = Number(readString(formData, key));
  return Number.isFinite(value) ? value : fallback;
}

function readId(formData: FormData) {
  const value = Number(readString(formData, "id"));
  return Number.isInteger(value) && value > 0 ? value : undefined;
}

function readDate(formData: FormData, key: string) {
  const value = readString(formData, key);
  const date = value ? new Date(`${value}T12:00:00.000Z`) : new Date();
  return Number.isNaN(date.valueOf()) ? new Date() : date;
}

function readCollection(formData: FormData): CollectionKey {
  const value = readString(formData, "collection");
  return collectionKeys.includes(value as CollectionKey) ? (value as CollectionKey) : "posts";
}

async function assertStudio() {
  const cookieStore = await cookies();
  if (!isValidStudioToken(cookieStore.get(studioCookieName)?.value)) {
    redirect("/studio?error=session-expired");
  }
}

async function postSlugExists(slug: string, exceptId?: number) {
  const condition = exceptId ? and(eq(posts.slug, slug), ne(posts.id, exceptId)) : eq(posts.slug, slug);
  const rows = await db.select({ id: posts.id }).from(posts).where(condition).limit(1);
  return rows.length > 0;
}

async function merchSlugExists(slug: string, exceptId?: number) {
  const condition = exceptId ? and(eq(merchDrops.slug, slug), ne(merchDrops.id, exceptId)) : eq(merchDrops.slug, slug);
  const rows = await db.select({ id: merchDrops.id }).from(merchDrops).where(condition).limit(1);
  return rows.length > 0;
}

async function projectSlugExists(slug: string, exceptId?: number) {
  const condition = exceptId ? and(eq(projects.slug, slug), ne(projects.id, exceptId)) : eq(projects.slug, slug);
  const rows = await db.select({ id: projects.id }).from(projects).where(condition).limit(1);
  return rows.length > 0;
}

async function publicIdExists(publicId: string, exceptId?: number) {
  const condition = exceptId ? and(eq(mediaItems.publicId, publicId), ne(mediaItems.id, exceptId)) : eq(mediaItems.publicId, publicId);
  const rows = await db.select({ id: mediaItems.id }).from(mediaItems).where(condition).limit(1);
  return rows.length > 0;
}

async function uniqueSlug(base: string, exists: (candidate: string) => Promise<boolean>) {
  const root = slugify(base);
  let candidate = root;
  let suffix = 2;

  while (await exists(candidate)) {
    candidate = `${root}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

async function uniquePublicId(base: string, exceptId?: number) {
  const root = makePublicId(base);
  let candidate = root;
  let suffix = 2;

  while (await publicIdExists(candidate, exceptId)) {
    candidate = `${root}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

export async function loginStudio(formData: FormData) {
  const passcode = readString(formData, "passcode");

  if (passcode !== getStudioPasscode()) {
    redirect("/studio?error=bad-passcode");
  }

  const cookieStore = await cookies();
  cookieStore.set(studioCookieName, getStudioToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });

  redirect("/studio?status=unlocked");
}

export async function logoutStudio() {
  const cookieStore = await cookies();
  cookieStore.delete(studioCookieName);
  redirect("/studio?status=locked");
}

export async function seedStudioContent() {
  await assertStudio();
  await seedContent();
  redirect("/studio?status=seeded");
}

export async function saveContent(formData: FormData) {
  await assertStudio();

  const collection = readCollection(formData);
  const id = readId(formData);
  const now = new Date();

  if (collection === "posts") {
    const title = readString(formData, "title", "Untitled essay");
    const slug = await uniqueSlug(readString(formData, "slug", title), (candidate) => postSlugExists(candidate, id));
    const values = {
      title,
      slug,
      excerpt: readBody(formData, "excerpt"),
      body: readBody(formData, "body", "## Draft\n\nStart here."),
      coverImage: readString(formData, "coverImage"),
      tags: parseTags(formData.get("tags")),
      featured: readBoolean(formData, "featured"),
      published: readBoolean(formData, "published"),
      publishedAt: readDate(formData, "publishedAt"),
      updatedAt: now,
    };

    if (id) {
      await db.update(posts).set(values).where(eq(posts.id, id));
    } else {
      await db.insert(posts).values(values);
    }
  }

  if (collection === "media") {
    const title = readString(formData, "title", "Untitled episode");
    const kindInput = readString(formData, "kind", "video");
    const kind: "video" | "podcast" = kindInput === "podcast" ? "podcast" : "video";
    const publicId = await uniquePublicId(readString(formData, "publicId", title), id);
    const values = {
      title,
      publicId,
      kind,
      description: readBody(formData, "description"),
      embedUrl: readString(formData, "embedUrl"),
      thumbnail: readString(formData, "thumbnail"),
      platform: readString(formData, "platform", kind === "podcast" ? "Podcast" : "YouTube"),
      duration: readString(formData, "duration"),
      episode: readInteger(formData, "episode", 1),
      tags: parseTags(formData.get("tags")),
      featured: readBoolean(formData, "featured"),
      published: readBoolean(formData, "published"),
      publishedAt: readDate(formData, "publishedAt"),
      updatedAt: now,
    };

    if (id) {
      await db.update(mediaItems).set(values).where(eq(mediaItems.id, id));
    } else {
      await db.insert(mediaItems).values(values);
    }
  }

  if (collection === "merch") {
    const title = readString(formData, "title", "Untitled drop");
    const statusInput = readString(formData, "status", "concept");
    const status: "concept" | "soon" | "live" = statusInput === "soon" || statusInput === "live" ? statusInput : "concept";
    const slug = await uniqueSlug(readString(formData, "slug", title), (candidate) => merchSlugExists(candidate, id));
    const values = {
      title,
      slug,
      description: readBody(formData, "description"),
      image: readString(formData, "image"),
      status,
      price: readString(formData, "price"),
      buyUrl: readString(formData, "buyUrl"),
      displayOrder: readInteger(formData, "displayOrder", 0),
      tags: parseTags(formData.get("tags")),
      published: readBoolean(formData, "published"),
      updatedAt: now,
    };

    if (id) {
      await db.update(merchDrops).set(values).where(eq(merchDrops.id, id));
    } else {
      await db.insert(merchDrops).values(values);
    }
  }

  if (collection === "projects") {
    const title = readString(formData, "title", "Untitled project");
    const slug = await uniqueSlug(readString(formData, "slug", title), (candidate) => projectSlugExists(candidate, id));
    const values = {
      title,
      slug,
      problem: readBody(formData, "problem"),
      outcome: readBody(formData, "outcome"),
      body: readBody(formData, "body", "## Case study\n\nAdd details here."),
      image: readString(formData, "image"),
      externalUrl: readString(formData, "externalUrl"),
      tags: parseTags(formData.get("tags")),
      featured: readBoolean(formData, "featured"),
      published: readBoolean(formData, "published"),
      publishedAt: readDate(formData, "publishedAt"),
      updatedAt: now,
    };

    if (id) {
      await db.update(projects).set(values).where(eq(projects.id, id));
    } else {
      await db.insert(projects).values(values);
    }
  }

  redirect(`/studio?status=saved-${collection}`);
}

export async function deleteContent(formData: FormData) {
  await assertStudio();

  const collection = readCollection(formData);
  const id = readId(formData);

  if (!id) {
    redirect("/studio?error=missing-id");
  }

  if (collection === "posts") {
    await db.delete(posts).where(eq(posts.id, id));
  }

  if (collection === "media") {
    await db.delete(mediaItems).where(eq(mediaItems.id, id));
  }

  if (collection === "merch") {
    await db.delete(merchDrops).where(eq(merchDrops.id, id));
  }

  if (collection === "projects") {
    await db.delete(projects).where(eq(projects.id, id));
  }

  redirect(`/studio?status=deleted-${collection}`);
}

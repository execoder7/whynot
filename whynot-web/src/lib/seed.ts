import { db } from "@/db";
import { mediaItems, merchDrops, posts, projects } from "@/db/schema";
import { seedMedia, seedMerch, seedPosts, seedProjects } from "@/lib/content";

export async function seedContent() {
  const insertedPosts = await db
    .insert(posts)
    .values(seedPosts)
    .onConflictDoNothing({ target: posts.slug })
    .returning({ id: posts.id });

  const insertedMedia = await db
    .insert(mediaItems)
    .values(seedMedia)
    .onConflictDoNothing({ target: mediaItems.publicId })
    .returning({ id: mediaItems.id });

  const insertedMerch = await db
    .insert(merchDrops)
    .values(seedMerch)
    .onConflictDoNothing({ target: merchDrops.slug })
    .returning({ id: merchDrops.id });

  const insertedProjects = await db
    .insert(projects)
    .values(seedProjects)
    .onConflictDoNothing({ target: projects.slug })
    .returning({ id: projects.id });

  return {
    posts: insertedPosts.length,
    media: insertedMedia.length,
    merch: insertedMerch.length,
    projects: insertedProjects.length,
  };
}

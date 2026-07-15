import { db } from "@/db";
import { subscribers } from "@/db/schema";
import { isValidEmail, normalizeEmail, parseTags } from "@/lib/utils";

export const dynamic = "force-dynamic";

type SubscribeSource = "newsletter" | "merch" | "studio";

const sources: SubscribeSource[] = ["newsletter", "merch", "studio"];

function parseSource(value: unknown): SubscribeSource {
  return typeof value === "string" && sources.includes(value as SubscribeSource)
    ? (value as SubscribeSource)
    : "newsletter";
}

function parseInterests(value: unknown, source: SubscribeSource) {
  if (Array.isArray(value)) {
    return parseTags(value.filter((item): item is string => typeof item === "string"));
  }

  if (typeof value === "string") {
    return parseTags(value);
  }

  return [source];
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      email?: unknown;
      source?: unknown;
      interests?: unknown;
    } | null;

    const email = normalizeEmail(typeof body?.email === "string" ? body.email : "");

    if (!isValidEmail(email)) {
      return Response.json({ ok: false, message: "Enter a valid email address." }, { status: 400 });
    }

    const source = parseSource(body?.source);
    const interests = parseInterests(body?.interests, source);
    const now = new Date();

    await db
      .insert(subscribers)
      .values({ email, source, interests, updatedAt: now })
      .onConflictDoUpdate({
        target: subscribers.email,
        set: { source, interests, updatedAt: now },
      });

    return Response.json({
      ok: true,
      message: source === "merch" ? "You’re on the merch waitlist." : "You’re subscribed.",
    });
  } catch {
    return Response.json(
      { ok: false, message: "Subscriber storage is not ready yet. Try again shortly." },
      { status: 500 },
    );
  }
}

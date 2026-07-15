import { seedContent } from "@/lib/seed";
import { getStudioPasscode } from "@/lib/studio-auth";

export const dynamic = "force-dynamic";

function isAuthorized(request: Request) {
  if (process.env.NODE_ENV !== "production") {
    return true;
  }

  const url = new URL(request.url);
  const key = url.searchParams.get("key") ?? request.headers.get("x-studio-passcode");
  return key === getStudioPasscode();
}

async function handleSeed(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, message: "Seed passcode required." }, { status: 401 });
  }

  try {
    const inserted = await seedContent();
    return Response.json({ ok: true, inserted });
  } catch (error) {
    return Response.json(
      {
        ok: false,
        message: error instanceof Error ? error.message : "Could not seed database.",
      },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
  return handleSeed(request);
}

export async function POST(request: Request) {
  return handleSeed(request);
}

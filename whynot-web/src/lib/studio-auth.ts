import { createHash } from "crypto";

export const studioCookieName = "why_not_studio";

export function getStudioPasscode() {
  return process.env.STUDIO_PASSCODE || "why-not";
}

export function getStudioToken() {
  const salt = process.env.STUDIO_COOKIE_SECRET ?? process.env.DATABASE_URL ?? "why-not-local";
  return createHash("sha256").update(`${getStudioPasscode()}:${salt}`).digest("hex");
}

export function isValidStudioToken(token: string | undefined) {
  return Boolean(token && token === getStudioToken());
}

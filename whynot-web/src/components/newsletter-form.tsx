"use client";

import { FormEvent, useState } from "react";

type NewsletterFormProps = {
  source?: "newsletter" | "merch" | "studio";
  interests?: string[];
  title?: string;
  placeholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  compact?: boolean;
};

export function NewsletterForm({
  source = "newsletter",
  interests = ["newsletter"],
  title,
  placeholder = "you@example.com",
  buttonLabel = source === "merch" ? "Notify me" : "Join the list",
  successMessage = source === "merch"
    ? "You’re on the drop waitlist."
    : "You’re in. Watch for the next dispatch.",
  compact = false,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, interests }),
      });
      const payload = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(payload?.message ?? "Could not save this email.");
      }

      setStatus("success");
      setMessage(payload?.message ?? successMessage);
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={compact ? "space-y-3" : "rounded-[2rem] border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-slate-950/40"}
    >
      {title ? <p className="mb-3 text-sm font-semibold text-slate-200">{title}</p> : null}
      <div className={compact ? "grid gap-3 sm:grid-cols-[1fr_auto]" : "grid gap-3 sm:grid-cols-[1fr_auto]"}>
        <label className="sr-only" htmlFor={`email-${source}`}>
          Email address
        </label>
        <input
          id={`email-${source}`}
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={placeholder}
          className="min-h-12 rounded-full border border-white/10 bg-slate-950/80 px-5 text-sm text-white outline-none ring-0 transition placeholder:text-slate-500 focus:border-amber-300/70 focus:ring-4 focus:ring-amber-300/10"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="min-h-12 rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-amber-300 px-6 text-sm font-black text-slate-950 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Saving…" : buttonLabel}
        </button>
      </div>
      <div
        className={`grid transition-all duration-300 ${message ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        aria-live="polite"
      >
        <p
          className={`overflow-hidden rounded-full px-4 py-2 text-sm ${
            status === "error"
              ? "bg-rose-500/10 text-rose-200"
              : "bg-emerald-400/10 text-emerald-200"
          }`}
        >
          {message || successMessage}
        </p>
      </div>
    </form>
  );
}

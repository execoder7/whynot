"use client";

import { useState } from "react";

export function CopyLinkButton({ label = "Copy link" }: { label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const href = window.location.href;
    await navigator.clipboard.writeText(href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-emerald-300/60 hover:bg-emerald-300/10 hover:text-white"
    >
      {copied ? "Copied" : label}
    </button>
  );
}

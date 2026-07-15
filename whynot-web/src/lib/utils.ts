export function slugify(input: string) {
  const slug = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);

  return slug || "why-not";
}

export function makePublicId(input: string) {
  return slugify(input).slice(0, 42) || `episode-${Date.now()}`;
}

export function parseTags(input: FormDataEntryValue | null | string[] | undefined) {
  if (Array.isArray(input)) {
    return [...new Set(input.map((tag) => tag.trim()).filter(Boolean))];
  }

  if (typeof input !== "string") {
    return [];
  }

  return [
    ...new Set(
      input
        .split(/[,#]/)
        .map((tag) => tag.trim())
        .filter(Boolean),
    ),
  ];
}

export function readingTime(markdown: string) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\-[\]()]/g, " ")
    .trim();
  const words = text ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatDate(value: Date | string | number) {
  const date = value instanceof Date ? value : new Date(value);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function toDateInput(value: Date | string | null | undefined) {
  if (!value) {
    return new Date().toISOString().slice(0, 10);
  }

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.valueOf()) ? new Date().toISOString().slice(0, 10) : date.toISOString().slice(0, 10);
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function arraysOverlap(a: string[], b: string[]) {
  const bSet = new Set(b.map((item) => item.toLowerCase()));
  return a.some((item) => bSet.has(item.toLowerCase()));
}

export function mergeUnique(a: string[], b: string[]) {
  return [...new Set([...a, ...b].map((item) => item.trim()).filter(Boolean))];
}

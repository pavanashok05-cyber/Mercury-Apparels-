export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export function isPlaceholder(value: string | undefined | null) {
  if (!value) return true;
  const trimmed = value.trim();
  return (
    trimmed.startsWith("[") ||
    /add .* in admin/i.test(trimmed) ||
    /to be added/i.test(trimmed)
  );
}

export function displayValue(value: string, fallback = "Add in admin") {
  return isPlaceholder(value) ? fallback : value;
}

export function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function categoryLabel(category: string) {
  const labels: Record<string, string> = {
    men: "Men's",
    women: "Women's",
    unisex: "Unisex",
  };
  return labels[category] ?? category;
}

export function fitLabel(fit: string) {
  const labels: Record<string, string> = {
    straight: "Straight fit",
    slim: "Slim fit",
    relaxed: "Relaxed fit",
    baggy: "Baggy fit",
    "wide-leg": "Wide leg",
    custom: "Custom",
  };
  return labels[fit] ?? fit;
}

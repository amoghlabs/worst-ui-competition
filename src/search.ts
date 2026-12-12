const DAY = 86_400_000;
export const FIRST_DAY = Date.UTC(2000, 0, 1) / DAY;
export const LAST_DAY = Date.UTC(2050, 11, 31) / DAY;
export type Bounds = { low: number; high: number };
export const initialBounds: Bounds = { low: FIRST_DAY, high: LAST_DAY };
export const midpoint = ({ low, high }: Bounds) => Math.floor((low + high) / 2);

export function narrow(bounds: Bounds, answer: "before" | "after" | "equal"): Bounds {
  const guess = midpoint(bounds);
  if (answer === "before") return { low: bounds.low, high: Math.max(bounds.low, guess - 1) };
  if (answer === "after") return { low: Math.min(bounds.high, guess + 1), high: bounds.high };
  // Equality is deliberately bureaucratic: retain the exact guess, but demand
  // repeated confirmation instead of accepting it before a singleton is reached.
  const radius = Math.floor((bounds.high - bounds.low) / 4);
  return { low: Math.max(bounds.low, guess - radius), high: Math.min(bounds.high, guess + radius) };
}

export function formatDate(day: number, weekday = false) {
  const date = new Date(day * DAY);
  const month = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(date);
  const plain = `${date.getUTCDate()} ${month} ${date.getUTCFullYear()}`;
  return weekday
    ? `${new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" }).format(date)}, ${plain}`
    : plain;
}

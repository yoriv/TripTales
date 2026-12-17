import { BUDGETS, MOODS, TAGS } from "../data/trips";
import type { Budget, BudgetId, Mood, MoodId, Tag, TagId } from "../types";

export const getMood = (id: MoodId): Mood => MOODS.find((m) => m.id === id) ?? MOODS[0];
export const getTag = (id: TagId): Tag => TAGS.find((t) => t.id === id) ?? TAGS[0];
export const getBudget = (id: BudgetId): Budget => BUDGETS.find((b) => b.id === id) ?? BUDGETS[0];

export const getMoodByScore = (score: number): Mood =>
  MOODS.reduce((closest, mood) =>
    Math.abs(mood.score - score) < Math.abs(closest.score - score) ? mood : closest
  , MOODS[0]);

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toTitleCase(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((word) => (word.length > 2 ? word[0].toUpperCase() + word.slice(1).toLowerCase() : word))
    .join(" ");
}

export function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "TT";
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? "").join("");
}

export function handleFrom(name: string): string {
  const handle = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, ".")
    .replace(/^\.+|\.+$/g, "");
  return `@${handle || "traveler"}`;
}

const AVATAR_PALETTES: [string, string][] = [
  ["#F2A93B", "#E4572E"],
  ["#2A9D8F", "#264653"],
  ["#E76F51", "#9C3D54"],
  ["#B56576", "#6D597A"],
  ["#5E8C61", "#2F4858"],
  ["#8E7DBE", "#4A3F8A"],
  ["#F4A261", "#D1495B"],
  ["#7B9E89", "#355070"],
];

export function paletteFor(seed: string): [string, string] {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 31 + seed.charCodeAt(i)) % 9973;
  return AVATAR_PALETTES[hash % AVATAR_PALETTES.length];
}

export function formatCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}m`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(count);
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return count === 1 ? singular : plural;
}

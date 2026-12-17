import { getBudget, getMood, getTag } from "../../lib/lookups";
import type { Budget, BudgetId, Mood, MoodId, TagId } from "../../types";

type BadgeVariant = "glass" | "soft" | "bare";

export function MoodBadge({ mood, variant = "soft" }: { mood: Mood | MoodId; variant?: BadgeVariant }) {
  const entry = typeof mood === "string" ? getMood(mood) : mood;
  return (
    <span className={`mood-badge mood-badge--${variant}`}>
      <span className="mood-badge__emoji" aria-hidden="true">
        {entry.emoji}
      </span>
      <span>{entry.label}</span>
    </span>
  );
}

export function BudgetBadge({ budget, variant = "soft" }: { budget: Budget | BudgetId; variant?: BadgeVariant }) {
  const entry = typeof budget === "string" ? getBudget(budget) : budget;
  return (
    <span className={`budget-badge budget-badge--${variant}`} title={`Trip budget: ${entry.label}`}>
      <span className="budget-badge__symbol" aria-hidden="true">
        {entry.symbol}
      </span>
      <span className="budget-badge__label">{entry.label}</span>
    </span>
  );
}

export function TagPill({ tagId, variant = "soft" }: { tagId: TagId; variant?: BadgeVariant }) {
  const tag = getTag(tagId);
  return (
    <span className={`tag-pill tag-pill--${variant}`}>
      <span aria-hidden="true">{tag.emoji}</span>
      {tag.label}
    </span>
  );
}

import { copy } from "../data/copy";
import type { ShareDraft } from "../types";

export type DraftErrors = Partial<Record<"destination" | "title" | "name" | "photos" | "opinion" | "mood" | "tags" | "budget" | "skipTip", string>>;

export const OPINION_MAX = 500;
export const OPINION_MIN = 20;
export const TITLE_MAX = 60;
export const SKIP_TIP_MAX = 160;
export const MAX_TAGS = 4;
export const MAX_PHOTOS = 5;

export function validateDraft(draft: ShareDraft): DraftErrors {
  const errors: DraftErrors = {};

  if (draft.destination.trim().length < 2) errors.destination = copy.share.errors.destination;
  if (draft.title.trim().length < 4) errors.title = copy.share.errors.title;
  else if (draft.title.trim().length > TITLE_MAX) errors.title = copy.share.errors.titleLong;
  if (draft.name.trim().length < 2) errors.name = copy.share.errors.name;
  if (draft.photos.length < 1) errors.photos = copy.share.errors.photos;

  const opinion = draft.opinion.trim();
  if (!opinion) errors.opinion = copy.share.errors.opinion;
  else if (opinion.length < OPINION_MIN) errors.opinion = copy.share.errors.opinionShort;
  else if (opinion.length > OPINION_MAX) errors.opinion = copy.share.errors.opinionLong;

  if (!draft.mood) errors.mood = copy.share.errors.mood;
  if (draft.tags.length < 1) errors.tags = copy.share.errors.tags;
  else if (draft.tags.length > MAX_TAGS) errors.tags = copy.share.errors.tagsMax;
  if (!draft.budget) errors.budget = copy.share.errors.budget;
  if (draft.skipTip.length > SKIP_TIP_MAX) errors.skipTip = copy.share.errors.skipTipLong;

  return errors;
}

export function firstErrorField(errors: DraftErrors): string | undefined {
  return Object.keys(errors)[0];
}

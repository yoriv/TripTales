export type MoodId = "awe" | "smitten" | "joyful" | "mellow" | "chaotic" | "meh";
export type TagId = "food" | "views" | "people" | "adventure" | "culture" | "nightlife";
export type BudgetId = "shoestring" | "comfortable" | "treat" | "lifetime";

export interface Mood {
  id: MoodId;
  emoji: string;
  label: string;
  /** 1–5, used to roll up an average mood for a destination. */
  score: number;
}

export interface Tag {
  id: TagId;
  emoji: string;
  label: string;
}

export interface Budget {
  id: BudgetId;
  /** Dollar signs shown on the badge. */
  symbol: string;
  label: string;
  hint: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  tagline: string;
  cover: string;
}

export interface Photo {
  src: string;
  alt: string;
}

export interface Author {
  name: string;
  handle: string;
  initials: string;
  /** Two-stop gradient for the avatar. */
  colors: [string, string];
}

export interface Post {
  id: string;
  destinationId: string;
  title: string;
  opinion: string;
  mood: MoodId;
  tags: TagId[];
  budget: BudgetId;
  skipTip: string;
  photos: Photo[];
  author: Author;
  tripType: string;
  dateLabel: string;
  likes: number;
  /** True for tales written on this device (no backend yet). */
  isLocal?: boolean;
}

export interface ShareDraft {
  destination: string;
  title: string;
  name: string;
  photos: Photo[];
  opinion: string;
  mood: MoodId | null;
  tags: TagId[];
  skipTip: string;
  budget: BudgetId | null;
}

export interface NewPostInput {
  destinationName: string;
  title: string;
  name: string;
  photos: Photo[];
  opinion: string;
  mood: MoodId;
  tags: TagId[];
  skipTip: string;
  budget: BudgetId;
}

export interface DestinationStats {
  postCount: number;
  photoCount: number;
  averageScore: number;
  averageMood: Mood;
  /** Percentage (0–100) of tales that loved each tag, sorted high to low. */
  tagBreakdown: { tag: Tag; percent: number; count: number }[];
  tips: { text: string; author: Author; postId: string; postTitle: string }[];
  photos: { photo: Photo; postId: string; postTitle: string; mood: Mood }[];
}

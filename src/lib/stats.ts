import { TAGS } from "../data/trips";
import type { DestinationStats, Post } from "../types";
import { getMood, getMoodByScore } from "./lookups";

export function computeDestinationStats(destinationId: string, allPosts: Post[]): DestinationStats {
  const posts = allPosts.filter((post) => post.destinationId === destinationId);
  const postCount = posts.length;
  const photoCount = posts.reduce((total, post) => total + post.photos.length, 0);
  const averageScore = postCount
    ? posts.reduce((total, post) => total + getMood(post.mood).score, 0) / postCount
    : 0;

  const tagBreakdown = TAGS.map((tag) => {
    const count = posts.filter((post) => post.tags.includes(tag.id)).length;
    return { tag, count, percent: postCount ? Math.round((count / postCount) * 100) : 0 };
  })
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.percent - a.percent || a.tag.label.localeCompare(b.tag.label));

  const tips = posts
    .filter((post) => post.skipTip.trim().length > 0)
    .sort((a, b) => b.likes - a.likes)
    .map((post) => ({
      text: post.skipTip,
      author: post.author,
      postId: post.id,
      postTitle: post.title,
    }));

  const photos = posts
    .slice()
    .sort((a, b) => b.likes - a.likes)
    .flatMap((post) =>
      post.photos.map((photo) => ({
        photo,
        postId: post.id,
        postTitle: post.title,
        mood: getMood(post.mood),
      }))
    );

  return {
    postCount,
    photoCount,
    averageScore: Math.round(averageScore * 10) / 10,
    averageMood: getMoodByScore(averageScore),
    tagBreakdown,
    tips,
    photos,
  };
}

/** Counts of each mood for the destination's mood-mix bar. */
export function moodDistribution(posts: Post[]) {
  const counts = new Map<string, number>();
  posts.forEach((post) => counts.set(post.mood, (counts.get(post.mood) ?? 0) + 1));
  return [...counts.entries()]
    .map(([moodId, count]) => ({ mood: getMood(moodId as Post["mood"]), count }))
    .sort((a, b) => b.count - a.count);
}

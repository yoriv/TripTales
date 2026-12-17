import { copy } from "../../data/copy";
import { moodDistribution } from "../../lib/stats";
import type { Mood, MoodId, Post } from "../../types";

export const MOOD_TINTS: Record<MoodId, string> = {
  awe: "#E4572E",
  smitten: "#EE8758",
  joyful: "#F2A93B",
  mellow: "#8FA37A",
  chaotic: "#B48EA8",
  meh: "#A3938A",
};

interface MoodSummaryProps {
  averageScore: number;
  averageMood: Mood;
  posts: Post[];
}

export function MoodSummary({ averageScore, averageMood, posts }: MoodSummaryProps) {
  const distribution = moodDistribution(posts);
  const total = posts.length || 1;
  const score = averageScore.toFixed(1);

  return (
    <section className="panel mood-panel" aria-labelledby="mood-heading">
      <div className="mood-panel__top">
        <div className="mood-panel__hero">
          <span className="mood-panel__emoji" aria-hidden="true">
            {averageMood.emoji}
          </span>
          <div>
            <p className="panel__eyebrow" id="mood-heading">
              {copy.destination.averageMood}
            </p>
            <p className="mood-panel__label">{averageMood.label}</p>
          </div>
        </div>
        <p className="mood-panel__score">
          <strong>{score}</strong>
          <span>{copy.destination.outOfFive}</span>
        </p>
      </div>

      <div
        className="meter"
        role="img"
        aria-label={`${copy.destination.averageMood}: ${score} out of 5`}
      >
        <span className="meter__fill" style={{ width: `${(averageScore / 5) * 100}%` }} />
      </div>

      <div className="mood-mix">
        <p className="mood-mix__title">{copy.destination.moodMix}</p>
        <div className="mood-mix__bar" aria-hidden="true">
          {distribution.map(({ mood, count }) => (
            <span
              key={mood.id}
              className="mood-mix__seg"
              style={{ flexGrow: count, background: MOOD_TINTS[mood.id as MoodId] ?? MOOD_TINTS.mellow }}
            />
          ))}
        </div>
        <ul className="mood-mix__legend">
          {distribution.map(({ mood, count }) => (
            <li key={mood.id}>
              <i style={{ background: MOOD_TINTS[mood.id as MoodId] }} aria-hidden="true" />
              <span>
                {mood.emoji} {mood.label}
              </span>
              <strong>{Math.round((count / total) * 100)}%</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

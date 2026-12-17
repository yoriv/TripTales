import type { CSSProperties } from "react";
import { copy } from "../../data/copy";
import type { DestinationStats } from "../../types";

interface TagBreakdownProps {
  entries: DestinationStats["tagBreakdown"];
  totalPosts: number;
}

export function TagBreakdown({ entries, totalPosts }: TagBreakdownProps) {
  return (
    <section className="panel tags-panel" aria-labelledby="loved-heading">
      <p className="panel__eyebrow" id="loved-heading">
        {copy.destination.lovedHeading}
      </p>
      <p className="panel__sub">{copy.destination.lovedSub(totalPosts)}</p>

      <ul className="tag-rows">
        {entries.map(({ tag, percent, count }, index) => (
          <li
            className="tag-row"
            key={tag.id}
            style={{ "--i": index, "--pct": `${percent}%` } as CSSProperties}
          >
            <div className="tag-row__head">
              <span className="tag-row__name">
                <span aria-hidden="true">{tag.emoji}</span>
                {tag.label}
              </span>
              <span className="tag-row__pct">
                {percent}
                <small>%</small>
              </span>
            </div>
            <div className="tag-row__track">
              <span className="tag-row__fill" />
            </div>
            <p className="tag-row__count">
              {count} of {totalPosts} {totalPosts === 1 ? "tale" : "tales"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

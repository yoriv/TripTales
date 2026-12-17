import { useCallback, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { Link } from "react-router-dom";
import { copy } from "../../data/copy";
import { formatCount } from "../../lib/lookups";
import type { Destination, Post } from "../../types";
import { Avatar } from "../ui/Avatar";
import { BudgetBadge, MoodBadge, TagPill } from "../ui/Badges";
import { Icon } from "../ui/Icon";
import { PhotoCarousel } from "./PhotoCarousel";

interface FeedCardProps {
  post: Post;
  index: number;
  active: boolean;
  liked: boolean;
  saved: boolean;
  likeCount: number;
  destination?: Destination;
  priority?: boolean;
  onLike: (post: Post) => void;
  onSave: (post: Post) => void;
}

interface HeartBurst {
  key: number;
  x: number;
  y: number;
}

const delay = (ms: number): CSSProperties => ({ "--d": `${ms}ms` }) as CSSProperties;

export function FeedCard({
  post,
  index,
  active,
  liked,
  saved,
  likeCount,
  destination,
  priority = false,
  onLike,
  onSave,
}: FeedCardProps) {
  const lastTap = useRef(0);
  const burstTimer = useRef<number | null>(null);
  const [burst, setBurst] = useState<HeartBurst | null>(null);

  const handlePointerUp = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if ((event.target as HTMLElement).closest("button, a")) return;
      const now = Date.now();
      if (now - lastTap.current < 320) {
        lastTap.current = 0;
        const rect = event.currentTarget.getBoundingClientRect();
        setBurst({
          key: now,
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        });
        if (burstTimer.current) window.clearTimeout(burstTimer.current);
        burstTimer.current = window.setTimeout(() => setBurst(null), 800);
        if (!liked) onLike(post);
      } else {
        lastTap.current = now;
      }
    },
    [liked, onLike, post]
  );

  const place = destination
    ? `${destination.name}${destination.country ? `, ${destination.country}` : ""}`
    : "Somewhere good";

  return (
    <article
      className={`feed-card${active ? " is-active" : ""}`}
      data-slide-index={index}
      aria-roledescription="tale"
      aria-label={`${post.title} — ${place}`}
    >
      <div className="feed-card__media" onPointerUp={handlePointerUp}>
        <PhotoCarousel photos={post.photos} priority={priority} label={post.title} />
        <div className="feed-card__shade" aria-hidden="true" />
      </div>

      {burst && (
        <span
          key={burst.key}
          className="heart-burst"
          style={{ left: burst.x, top: burst.y }}
          aria-hidden="true"
        >
          <Icon name="heart" size={104} filled strokeWidth={1.5} />
        </span>
      )}

      <div className="feed-card__content">
        <div className="feed-card__chips stagger" style={delay(60)}>
          <Link to={`/d/${post.destinationId}`} className="glass-chip glass-chip--place">
            <Icon name="mapPin" size={13} strokeWidth={2.2} />
            {place}
          </Link>
          <MoodBadge mood={post.mood} variant="glass" />
        </div>

        <h2 className="feed-card__title stagger" style={delay(120)}>
          {post.title}
        </h2>

        <p className="feed-card__opinion stagger" style={delay(180)}>
          {post.opinion}
        </p>

        <div className="feed-card__tags stagger" style={delay(240)}>
          {post.tags.map((tagId) => (
            <TagPill key={tagId} tagId={tagId} variant="glass" />
          ))}
        </div>

        <div className="feed-card__meta stagger" style={delay(300)}>
          <BudgetBadge budget={post.budget} variant="glass" />
          <span className="feed-card__sep" aria-hidden="true" />
          <span>{post.tripType}</span>
        </div>

        <div className="feed-card__footer stagger" style={delay(360)}>
          <div className="feed-card__author">
            <Avatar author={post.author} size={36} />
            <div className="feed-card__author-text">
              <strong>{post.author.name}</strong>
              <span>{post.dateLabel}</span>
            </div>
          </div>

          <div className="feed-card__actions">
            <button
              type="button"
              className={`action-btn action-btn--like${liked ? " is-liked" : ""}`}
              onClick={() => onLike(post)}
              aria-pressed={liked}
              aria-label={liked ? copy.home.liked : copy.home.like}
            >
              <Icon name="heart" size={20} filled={liked} />
              <span>{formatCount(likeCount)}</span>
            </button>
            <button
              type="button"
              className={`action-btn action-btn--save${saved ? " is-saved" : ""}`}
              onClick={() => onSave(post)}
              aria-pressed={saved}
              aria-label={saved ? copy.home.saved : copy.home.save}
            >
              <Icon name="bookmark" size={18} filled={saved} />
              <span>{saved ? copy.home.saved : copy.home.saveShort}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

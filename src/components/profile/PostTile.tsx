import { Link } from "react-router-dom";
import { copy } from "../../data/copy";
import { formatCount, getMood } from "../../lib/lookups";
import type { Destination, Post } from "../../types";
import { Icon } from "../ui/Icon";
import { Photo } from "../ui/Photo";

interface PostTileProps {
  post: Post;
  destination?: Destination;
  likeCount: number;
  onRemove?: () => void;
}

export function PostTile({ post, destination, likeCount, onRemove }: PostTileProps) {
  const mood = getMood(post.mood);

  return (
    <article className="post-tile">
      <Link
        to="/"
        state={{ postId: post.id }}
        className="post-tile__link"
        aria-label={`${copy.profile.open}: ${post.title}`}
      >
        <Photo
          src={post.photos[0].src}
          alt={post.photos[0].alt}
          width={500}
          sizes="(max-width: 520px) 44vw, 220px"
          className="post-tile__photo"
        />
        <span className="post-tile__shade" aria-hidden="true" />
        <span className="post-tile__text">
          <span className="post-tile__place">{destination?.name ?? copy.explore.newPlace}</span>
          <span className="post-tile__title">{post.title}</span>
          <span className="post-tile__meta">
            <span className="post-tile__mood" aria-hidden="true">
              {mood.emoji}
            </span>
            <span>{mood.label}</span>
            <span className="post-tile__likes">
              <Icon name="heart" size={12} filled />
              {formatCount(likeCount)}
            </span>
          </span>
        </span>
      </Link>

      {onRemove && (
        <button
          type="button"
          className="post-tile__remove icon-btn on-photo"
          onClick={onRemove}
          aria-label={copy.profile.removeSaved}
          title={copy.profile.removeSaved}
        >
          <Icon name="bookmark" size={16} filled />
        </button>
      )}
    </article>
  );
}

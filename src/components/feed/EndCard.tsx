import { Link } from "react-router-dom";
import { copy } from "../../data/copy";
import { Icon } from "../ui/Icon";

interface EndCardProps {
  index: number;
  onBackToTop: () => void;
}

export function EndCard({ index, onBackToTop }: EndCardProps) {
  return (
    <article className="feed-end" data-slide-index={index} aria-label={copy.home.endTitle}>
      <div className="feed-end__glow" aria-hidden="true" />
      <div className="feed-end__inner">
        <span className="feed-end__emoji" aria-hidden="true">
          🌍
        </span>
        <p className="eyebrow">{copy.brand.tagline}</p>
        <h2 className="feed-end__title">{copy.home.endTitle}</h2>
        <p className="feed-end__body">{copy.home.endBody}</p>
        <Link to="/share" className="btn btn--primary btn--lg">
          <Icon name="plus" size={20} strokeWidth={2.5} />
          {copy.home.endCta}
        </Link>
        <button type="button" className="btn btn--ghost" onClick={onBackToTop}>
          <Icon name="arrowUp" size={18} />
          {copy.home.backToTop}
        </button>
      </div>
    </article>
  );
}

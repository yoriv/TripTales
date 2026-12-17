import { Link } from "react-router-dom";

interface EmptyStateProps {
  emoji: string;
  title: string;
  body: string;
  cta?: { label: string; to?: string; onClick?: () => void };
  compact?: boolean;
}

export function EmptyState({ emoji, title, body, cta, compact = false }: EmptyStateProps) {
  return (
    <div className={`empty-state${compact ? " empty-state--compact" : ""}`}>
      <div className="empty-state__art" aria-hidden="true">
        <span className="empty-state__ring" />
        <span className="empty-state__emoji">{emoji}</span>
      </div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__body">{body}</p>
      {cta?.to && (
        <Link className="btn btn--primary" to={cta.to}>
          {cta.label}
        </Link>
      )}
      {cta?.onClick && (
        <button className="btn btn--primary" type="button" onClick={cta.onClick}>
          {cta.label}
        </button>
      )}
    </div>
  );
}

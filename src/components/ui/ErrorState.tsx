import { Icon } from "./Icon";

interface ErrorStateProps {
  title: string;
  body: string;
  onRetry: () => void;
  retryLabel: string;
}

export function ErrorState({ title, body, onRetry, retryLabel }: ErrorStateProps) {
  return (
    <div className="error-state" role="alert">
      <div className="error-state__art" aria-hidden="true">
        <span className="error-state__blob" />
        <span className="error-state__emoji">🧭</span>
        <span className="error-state__badge">
          <Icon name="alert" size={18} />
        </span>
      </div>
      <h2 className="error-state__title">{title}</h2>
      <p className="error-state__body">{body}</p>
      <button className="btn btn--primary" type="button" onClick={onRetry}>
        <Icon name="refresh" size={18} />
        {retryLabel}
      </button>
    </div>
  );
}

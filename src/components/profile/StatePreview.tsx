import { copy } from "../../data/copy";
import { Icon } from "../ui/Icon";

interface StatePreviewProps {
  onLoading: () => void;
  onError: () => void;
}

export function StatePreview({ onLoading, onError }: StatePreviewProps) {
  return (
    <section className="panel preview-panel" aria-labelledby="preview-heading">
      <div className="preview-panel__head">
        <span className="preview-panel__icon" aria-hidden="true">
          <Icon name="sparkle" size={18} />
        </span>
        <div>
          <h2 className="preview-panel__title" id="preview-heading">
            {copy.profile.previewTitle}
          </h2>
          <p className="preview-panel__body">{copy.profile.previewBody}</p>
        </div>
      </div>
      <div className="preview-panel__actions">
        <button type="button" className="btn btn--soft btn--sm" onClick={onLoading}>
          <Icon name="refresh" size={16} />
          {copy.profile.previewLoading}
        </button>
        <button type="button" className="btn btn--soft btn--sm" onClick={onError}>
          <Icon name="alert" size={16} />
          {copy.profile.previewError}
        </button>
      </div>
    </section>
  );
}

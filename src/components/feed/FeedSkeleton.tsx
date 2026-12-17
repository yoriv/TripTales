import { copy } from "../../data/copy";
import { Skeleton } from "../ui/Skeleton";

export function FeedSkeleton() {
  return (
    <div className="feed-skeleton" role="status" aria-live="polite" aria-busy="true">
      <div className="feed-skeleton__photo">
        <span className="feed-skeleton__hud">
          <Skeleton width="86px" height="26px" radius="999px" />
        </span>
        <span className="feed-skeleton__note">
          <span className="spinner" aria-hidden="true" />
          {copy.home.loadingTitle}
        </span>
      </div>

      <div className="feed-skeleton__content" aria-hidden="true">
        <div className="feed-skeleton__row">
          <Skeleton width="152px" height="30px" radius="999px" />
          <Skeleton width="106px" height="30px" radius="999px" />
        </div>
        <div className="feed-skeleton__lines">
          <Skeleton width="88%" height="32px" radius="10px" />
          <Skeleton width="60%" height="32px" radius="10px" />
        </div>
        <div className="feed-skeleton__lines">
          <Skeleton width="100%" height="13px" radius="6px" />
          <Skeleton width="96%" height="13px" radius="6px" />
          <Skeleton width="72%" height="13px" radius="6px" />
        </div>
        <div className="feed-skeleton__row">
          <Skeleton width="78px" height="28px" radius="999px" />
          <Skeleton width="64px" height="28px" radius="999px" />
          <Skeleton width="86px" height="28px" radius="999px" />
        </div>
        <div className="feed-skeleton__footer">
          <Skeleton width="40px" height="20px" radius="999px" />
          <div className="feed-skeleton__author">
            <Skeleton width="36px" height="36px" radius="999px" />
            <div className="feed-skeleton__author-lines">
              <Skeleton width="96px" height="12px" radius="6px" />
              <Skeleton width="58px" height="10px" radius="6px" />
            </div>
          </div>
          <Skeleton width="62px" height="38px" radius="999px" />
          <Skeleton width="86px" height="38px" radius="999px" />
        </div>
      </div>
    </div>
  );
}

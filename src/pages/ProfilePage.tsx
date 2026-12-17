import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PostTile } from "../components/profile/PostTile";
import { StatePreview } from "../components/profile/StatePreview";
import { Avatar } from "../components/ui/Avatar";
import { EmptyState } from "../components/ui/EmptyState";
import { Reveal } from "../components/ui/Reveal";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useToast } from "../context/ToastProvider";
import { useTrips } from "../context/TripStore";
import { copy } from "../data/copy";
import { FORCE_ERROR_KEY, FORCE_SKELETON_KEY } from "../lib/demoFlags";
import { formatCount, initialsFrom, paletteFor } from "../lib/lookups";
import type { Post } from "../types";

type ProfileTab = "mine" | "saved";

export function ProfilePage() {
  const { posts, getDestination, savedIds, toggleSave, likeCountFor, profileName } = useTrips();
  const { pushToast } = useToast();
  const navigate = useNavigate();
  const [tab, setTab] = useState<ProfileTab>("mine");

  const myPosts = useMemo(() => posts.filter((post) => post.isLocal), [posts]);
  const savedPosts = useMemo(
    () => posts.filter((post) => savedIds.has(post.id)),
    [posts, savedIds]
  );
  const likesReceived = myPosts.reduce((total, post) => total + likeCountFor(post), 0);

  const displayName = profileName.trim() || copy.profile.guestName;
  const identity = useMemo(
    () => ({
      name: displayName,
      initials: initialsFrom(displayName),
      colors: paletteFor(displayName),
    }),
    [displayName]
  );

  const removeSaved = (post: Post) => {
    const nowSaved = toggleSave(post.id);
    if (!nowSaved) pushToast(copy.home.unsavedToast);
  };

  const previewLoading = () => {
    sessionStorage.setItem(FORCE_SKELETON_KEY, "1");
    navigate("/");
  };

  const previewError = () => {
    sessionStorage.setItem(FORCE_ERROR_KEY, "1");
    navigate("/");
  };

  const tabClass = (value: ProfileTab) => `tab${tab === value ? " is-active" : ""}`;

  return (
    <div className="page profile-page page-enter">
      <header className="page-top">
        <div>
          <p className="eyebrow">{copy.profile.eyebrow}</p>
          <h1 className="display-title">{copy.profile.title}</h1>
        </div>
        <ThemeToggle />
      </header>

      <section className="identity-card" aria-label="Your profile">
        <span className="identity-card__glow" aria-hidden="true" />
        <div className="identity-card__top">
          <Avatar author={identity} size={62} className="identity-card__avatar" />
          <div>
            <h2 className="identity-card__name">{displayName}</h2>
            <p className="identity-card__sub">{copy.profile.guestSub}</p>
          </div>
        </div>
        <dl className="identity-stats">
          <div>
            <dt>{copy.profile.stats.tales}</dt>
            <dd>{myPosts.length}</dd>
          </div>
          <div>
            <dt>{copy.profile.stats.saved}</dt>
            <dd>{savedPosts.length}</dd>
          </div>
          <div>
            <dt>{copy.profile.stats.likes}</dt>
            <dd>{formatCount(likesReceived)}</dd>
          </div>
        </dl>
      </section>

      <div className="tabs" role="tablist" aria-label="Your collections">
        <button
          type="button"
          role="tab"
          id="tab-mine"
          aria-selected={tab === "mine"}
          aria-controls="profile-panel"
          className={tabClass("mine")}
          onClick={() => setTab("mine")}
        >
          {copy.profile.tabs.mine}
          <span className="tab__count">{myPosts.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="tab-saved"
          aria-selected={tab === "saved"}
          aria-controls="profile-panel"
          className={tabClass("saved")}
          onClick={() => setTab("saved")}
        >
          {copy.profile.tabs.saved}
          <span className="tab__count">{savedPosts.length}</span>
        </button>
      </div>

      <div role="tabpanel" id="profile-panel" aria-labelledby={`tab-${tab}`} className="profile-panel">
        {tab === "mine" &&
          (myPosts.length > 0 ? (
            <div className="post-grid">
              {myPosts.map((post, index) => (
                <Reveal key={post.id} delay={Math.min(index, 5) * 60}>
                  <PostTile
                    post={post}
                    destination={getDestination(post.destinationId)}
                    likeCount={likeCountFor(post)}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              emoji="📓"
              title={copy.profile.mineEmptyTitle}
              body={copy.profile.mineEmptyBody}
              cta={{ label: copy.profile.mineEmptyCta, to: "/share" }}
            />
          ))}

        {tab === "saved" &&
          (savedPosts.length > 0 ? (
            <div className="post-grid">
              {savedPosts.map((post, index) => (
                <Reveal key={post.id} delay={Math.min(index, 5) * 60}>
                  <PostTile
                    post={post}
                    destination={getDestination(post.destinationId)}
                    likeCount={likeCountFor(post)}
                    onRemove={() => removeSaved(post)}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState
              emoji="🔖"
              title={copy.profile.savedEmptyTitle}
              body={copy.profile.savedEmptyBody}
              cta={{ label: copy.profile.savedEmptyCta, to: "/" }}
            />
          ))}
      </div>

      <StatePreview onLoading={previewLoading} onError={previewError} />

      <footer className="page-footer">
        <p className="page-footer__brand">{copy.profile.about}</p>
        <p className="page-footer__note">{copy.profile.madeWith}</p>
      </footer>
    </div>
  );
}

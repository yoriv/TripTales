import { useCallback, useEffect, useRef, useState } from "react";
import type { UIEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { EndCard } from "../components/feed/EndCard";
import { FeedCard } from "../components/feed/FeedCard";
import { FeedSkeleton } from "../components/feed/FeedSkeleton";
import { Brand } from "../components/ui/Brand";
import { ErrorState } from "../components/ui/ErrorState";
import { Icon } from "../components/ui/Icon";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useToast } from "../context/ToastProvider";
import { useTrips } from "../context/TripStore";
import { copy } from "../data/copy";
import {
  FORCE_ERROR_KEY,
  FORCE_SKELETON_KEY,
  FORCE_SKELETON_MS,
  SEEN_FEED_KEY,
} from "../lib/demoFlags";
import type { Post } from "../types";

type Phase = "loading" | "ready" | "error";

interface FeedLocationState {
  demoError?: boolean;
  postId?: string;
}

const pad = (value: number) => String(value).padStart(2, "0");

export function HomePage() {
  const {
    posts,
    destinations,
    likedIds,
    savedIds,
    toggleLike,
    toggleSave,
    likeCountFor,
  } = useTrips();
  const { pushToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const retryRef = useRef(false);

  const locationState = location.state as FeedLocationState | null;

  const [phase, setPhase] = useState<Phase>(() => {
    const flagged = sessionStorage.getItem(FORCE_ERROR_KEY) === "1" || Boolean(locationState?.demoError);
    return flagged ? "error" : "loading";
  });
  const [attempt, setAttempt] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const targetPostId = locationState?.postId;

  /* Clear one-shot demo error flags after reading them. */
  useEffect(() => {
    if (phase !== "error") return;
    sessionStorage.removeItem(FORCE_ERROR_KEY);
    if ((location.state as FeedLocationState | null)?.demoError) {
      navigate(location.pathname, { replace: true, state: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Simulated load: first visit and previews show the skeleton long enough to read. */
  useEffect(() => {
    if (phase !== "loading") return;
    const forced = sessionStorage.getItem(FORCE_SKELETON_KEY) === "1";
    const seen = sessionStorage.getItem(SEEN_FEED_KEY) === "1";
    const delay = forced ? FORCE_SKELETON_MS : retryRef.current ? 950 : seen ? 0 : 1150;
    const timer = window.setTimeout(() => {
      sessionStorage.removeItem(FORCE_SKELETON_KEY);
      sessionStorage.setItem(SEEN_FEED_KEY, "1");
      retryRef.current = false;
      setPhase("ready");
    }, delay);
    return () => window.clearTimeout(timer);
  }, [phase, attempt]);

  /* Active-card tracking for the entrance animations and counter. */
  useEffect(() => {
    if (phase !== "ready") return;
    const root = scrollerRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const slides = Array.from(root.querySelectorAll<HTMLElement>("[data-slide-index]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number((entry.target as HTMLElement).dataset.slideIndex);
          if (Number.isFinite(index)) setActiveIndex(index);
        });
      },
      { root, threshold: 0.55 }
    );
    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [phase, posts.length]);

  /* Jump to a specific tale when arriving from a destination, search or profile. */
  useEffect(() => {
    if (phase !== "ready" || !targetPostId) return;
    const index = posts.findIndex((post) => post.id === targetPostId);
    if (index < 0) return;
    const timer = window.setTimeout(() => {
      const scroller = scrollerRef.current;
      if (scroller) {
        scroller.scrollTop = index * scroller.clientHeight;
        setActiveIndex(index);
        setHasInteracted(true);
      }
      navigate(location.pathname, { replace: true, state: null });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [phase, targetPostId, posts, navigate, location.pathname]);

  const handleRetry = useCallback(() => {
    retryRef.current = true;
    setAttempt((value) => value + 1);
    setPhase("loading");
  }, []);

  const handleLike = useCallback(
    (post: Post) => {
      const nowLiked = toggleLike(post.id);
      if (nowLiked) pushToast(copy.home.likedToast);
    },
    [pushToast, toggleLike]
  );

  const handleSave = useCallback(
    (post: Post) => {
      const nowSaved = toggleSave(post.id);
      pushToast(nowSaved ? copy.home.savedToast : copy.home.unsavedToast);
    },
    [pushToast, toggleSave]
  );

  const handleFeedScroll = useCallback(
    (event: UIEvent<HTMLDivElement>) => {
      if (!hasInteracted && event.currentTarget.scrollTop > 8) setHasInteracted(true);
    },
    [hasInteracted]
  );

  const backToTop = useCallback(() => {
    scrollerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const displayedIndex = Math.min(activeIndex, Math.max(posts.length - 1, 0)) + 1;
  const showHint = phase === "ready" && activeIndex === 0 && !hasInteracted && posts.length > 1;

  return (
    <div className="home">
      <header className="home-topbar">
        <Brand />
        {phase === "ready" && posts.length > 0 && (
          <span className="home-topbar__count" aria-hidden="true">
            <strong>{pad(displayedIndex)}</strong>
            <span> / {pad(posts.length)}</span>
          </span>
        )}
        <ThemeToggle className="on-photo" />
      </header>

      {phase === "loading" && <FeedSkeleton />}

      {phase === "error" && (
        <div className="home-state">
          <ErrorState
            title={copy.home.errorTitle}
            body={copy.home.errorBody}
            onRetry={handleRetry}
            retryLabel={copy.common.retry}
          />
        </div>
      )}

      {phase === "ready" && (
        <>
          <div
            className="feed-scroller"
            ref={scrollerRef}
            onScroll={handleFeedScroll}
            tabIndex={-1}
            role="region"
            aria-label={copy.home.feedLabel}
          >
            {posts.map((post, index) => (
              <FeedCard
                key={post.id}
                post={post}
                index={index}
                active={activeIndex === index}
                liked={likedIds.has(post.id)}
                saved={savedIds.has(post.id)}
                likeCount={likeCountFor(post)}
                destination={destinations.find((destination) => destination.id === post.destinationId)}
                priority={index === 0}
                onLike={handleLike}
                onSave={handleSave}
              />
            ))}
            <EndCard index={posts.length} onBackToTop={backToTop} />
          </div>

          {showHint && (
            <div className="swipe-hint" aria-hidden="true">
              <span className="swipe-hint__icon">
                <Icon name="arrowUp" size={16} strokeWidth={2.6} />
              </span>
              <span className="swipe-hint__text">
                <strong>{copy.home.swipeHint}</strong>
                <small>{copy.home.doubleTapHint}</small>
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

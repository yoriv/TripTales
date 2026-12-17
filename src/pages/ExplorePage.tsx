import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/ui/EmptyState";
import { Icon } from "../components/ui/Icon";
import { Photo } from "../components/ui/Photo";
import { Reveal } from "../components/ui/Reveal";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useTrips } from "../context/TripStore";
import { copy } from "../data/copy";
import { TAGS } from "../data/trips";
import { getMood, getMoodByScore } from "../lib/lookups";

export function ExplorePage() {
  const { posts, destinations } = useTrips();
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  const items = useMemo(
    () =>
      destinations.map((destination) => {
        const list = posts.filter((post) => post.destinationId === destination.id);
        const postCount = list.length;
        const averageScore = postCount
          ? list.reduce((total, post) => total + getMood(post.mood).score, 0) / postCount
          : 0;
        const tagCounts = TAGS.map((tag) => ({
          tag,
          count: list.filter((post) => post.tags.includes(tag.id)).length,
        })).sort((a, b) => b.count - a.count);
        const leader = tagCounts[0];
        const topTag = leader && leader.count > 0 ? leader : null;
        return {
          destination,
          postCount,
          averageScore,
          averageMood: getMoodByScore(averageScore),
          topTag,
          topPercent: topTag && postCount ? Math.round((topTag.count / postCount) * 100) : 0,
        };
      }),
    [destinations, posts]
  );

  const filtered = items.filter(({ destination, topTag }) => {
    if (!trimmed) return true;
    return [destination.name, destination.country, destination.tagline, topTag?.tag.label ?? ""]
      .join(" ")
      .toLowerCase()
      .includes(trimmed);
  });

  return (
    <div className="page explore-page page-enter">
      <header className="page-top">
        <div>
          <p className="eyebrow">{copy.explore.eyebrow}</p>
          <h1 className="display-title">{copy.explore.title}</h1>
        </div>
        <ThemeToggle />
      </header>
      <p className="lede">{copy.explore.intro}</p>

      <div className="search-field">
        <Icon name="search" size={18} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={copy.explore.searchPlaceholder}
          aria-label={copy.explore.searchPlaceholder}
          enterKeyHint="search"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="search-field__clear"
            onClick={() => setQuery("")}
            aria-label={copy.explore.clear}
          >
            <Icon name="close" size={15} />
          </button>
        )}
      </div>

      <p className="result-count" role="status" aria-live="polite">
        {copy.explore.placesCount(filtered.length)}
        {trimmed ? ` · “${query.trim()}”` : ""}
      </p>

      {items.length === 0 ? (
        <EmptyState
          emoji="🧳"
          title={copy.profile.mineEmptyTitle}
          body={copy.profile.mineEmptyBody}
          cta={{ label: copy.profile.mineEmptyCta, to: "/share" }}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          emoji="🔍"
          title={copy.explore.noResultsTitle}
          body={copy.explore.noResultsBody}
          cta={{ label: copy.explore.clear, onClick: () => setQuery("") }}
        />
      ) : (
        <div className="dest-list">
          {filtered.map(({ destination, postCount, averageScore, averageMood, topTag, topPercent }, index) => (
            <Reveal key={destination.id} delay={Math.min(index, 5) * 70}>
              <Link to={`/d/${destination.id}`} className="dest-card">
                <Photo
                  src={destination.cover}
                  alt={`${destination.name}${destination.country ? `, ${destination.country}` : ""}`}
                  width={900}
                  sizes="(max-width: 520px) 100vw, 480px"
                  className="dest-card__photo"
                />
                <span className="dest-card__shade" aria-hidden="true" />

                <span className="dest-card__top">
                  <span className="glass-chip">
                    <Icon name="sparkle" size={13} />
                    {copy.explore.talesCount(postCount)}
                  </span>
                  <span className="mood-badge mood-badge--glass">
                    <span className="mood-badge__emoji" aria-hidden="true">
                      {averageMood.emoji}
                    </span>
                    {averageScore.toFixed(1)}
                  </span>
                </span>

                <span className="dest-card__body">
                  <span className="eyebrow eyebrow--light">
                    {destination.country || copy.explore.newPlace}
                  </span>
                  <span className="dest-card__name">{destination.name}</span>
                  <span className="dest-card__tagline">{destination.tagline}</span>
                  <span className="dest-card__foot">
                    {topTag && (
                      <span className="tag-pill tag-pill--glass">
                        <span aria-hidden="true">{topTag.tag.emoji}</span>
                        {copy.explore.mostLoved}: {topTag.tag.label}
                        <span className="dest-card__pct">{topPercent}%</span>
                      </span>
                    )}
                    <span className="dest-card__arrow" aria-hidden="true">
                      <Icon name="arrowUp" size={18} strokeWidth={2.4} />
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}

      <footer className="page-footer">
        <p className="page-footer__brand">
          {copy.brand.name} · {copy.brand.tagline}
        </p>
        <p className="page-footer__note">{copy.profile.madeWith}</p>
      </footer>
    </div>
  );
}

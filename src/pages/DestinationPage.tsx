import { useCallback, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Lightbox } from "../components/destination/Lightbox";
import { MoodSummary } from "../components/destination/MoodSummary";
import { PhotoGrid } from "../components/destination/PhotoGrid";
import { TagBreakdown } from "../components/destination/TagBreakdown";
import { TipList } from "../components/destination/TipList";
import { Avatar } from "../components/ui/Avatar";
import { EmptyState } from "../components/ui/EmptyState";
import { Icon } from "../components/ui/Icon";
import { Photo } from "../components/ui/Photo";
import { Reveal } from "../components/ui/Reveal";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useTrips } from "../context/TripStore";
import { copy } from "../data/copy";
import { formatCount, getMood } from "../lib/lookups";
import { computeDestinationStats } from "../lib/stats";

export function DestinationPage() {
  const { slug = "" } = useParams();
  const { posts, getDestination, likeCountFor } = useTrips();
  const location = useLocation();
  const navigate = useNavigate();

  const destination = getDestination(slug);
  const destinationPosts = useMemo(
    () => posts.filter((post) => post.destinationId === slug),
    [posts, slug]
  );
  const stats = useMemo(
    () => (destination && destinationPosts.length > 0 ? computeDestinationStats(slug, posts) : null),
    [destination, destinationPosts.length, slug, posts]
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const goBack = useCallback(() => {
    if (location.key !== "default") navigate(-1);
    else navigate("/explore");
  }, [location.key, navigate]);

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const changeLightbox = useCallback((index: number) => setLightboxIndex(index), []);

  if (!destination || !stats) {
    return (
      <div className="page page-enter destination-missing">
        <header className="page-bar">
          <button type="button" className="icon-btn" onClick={goBack} aria-label={copy.common.back}>
            <Icon name="arrowLeft" size={20} />
          </button>
          <ThemeToggle />
        </header>
        <EmptyState
          emoji="🗺️"
          title={copy.destination.notFoundTitle}
          body={copy.destination.notFoundBody}
          cta={{ label: copy.destination.notFoundCta, to: "/explore" }}
        />
      </div>
    );
  }

  const placeLabel = destination.country
    ? `${destination.country} · ${copy.destination.postsCount(stats.postCount)}`
    : copy.destination.postsCount(stats.postCount);

  return (
    <div className="destination-page page-enter">
      <article className="dest-hero">
        <Photo
          src={destination.cover}
          alt={`${destination.name}${destination.country ? `, ${destination.country}` : ""} — travel photo`}
          width={1200}
          sizes="(max-width: 520px) 100vw, 480px"
          priority
          className="dest-hero__photo"
        />
        <div className="dest-hero__shade" aria-hidden="true" />

        <div className="dest-hero__top">
          <button type="button" className="icon-btn on-photo" onClick={goBack} aria-label={copy.common.back}>
            <Icon name="arrowLeft" size={20} />
          </button>
          <ThemeToggle className="on-photo" />
        </div>

        <div className="dest-hero__text">
          <p className="eyebrow eyebrow--light dest-hero__eyebrow">{placeLabel}</p>
          <h1 className="dest-hero__title">{destination.name}</h1>
          <p className="dest-hero__tagline">{destination.tagline}</p>
        </div>
      </article>

      <div className="dest-content">
        <Reveal>
          <MoodSummary
            averageScore={stats.averageScore}
            averageMood={stats.averageMood}
            posts={destinationPosts}
          />
        </Reveal>

        <Reveal delay={60}>
          <TagBreakdown entries={stats.tagBreakdown} totalPosts={stats.postCount} />
        </Reveal>

        <TipList tips={stats.tips} />

        <PhotoGrid photos={stats.photos} onOpen={openLightbox} />

        <section className="section" aria-labelledby="tales-heading">
          <Reveal>
            <header className="section-head">
              <p className="eyebrow">{copy.destination.talesEyebrow}</p>
              <h2 className="section-head__title" id="tales-heading">
                {copy.destination.talesHeading} {destination.name}
              </h2>
              <p className="section-head__sub">{copy.destination.talesSub(stats.postCount)}</p>
            </header>
          </Reveal>

          <div className="tale-list">
            {destinationPosts.map((post, index) => {
              const mood = getMood(post.mood);
              return (
                <Reveal key={post.id} delay={Math.min(index, 4) * 60}>
                  <Link to="/" state={{ postId: post.id }} className="tale-row">
                    <Photo
                      src={post.photos[0].src}
                      alt=""
                      width={300}
                      sizes="88px"
                      className="tale-row__thumb"
                    />
                    <div className="tale-row__body">
                      <p className="tale-row__meta">
                        <span aria-hidden="true">{mood.emoji}</span>
                        {mood.label} · {post.dateLabel}
                      </p>
                      <h3 className="tale-row__title">{post.title}</h3>
                      <p className="tale-row__author">
                        <Avatar author={post.author} size={20} />
                        {post.author.name}
                        <span className="tale-row__likes">
                          <Icon name="heart" size={13} filled />
                          {formatCount(likeCountFor(post))}
                        </span>
                      </p>
                    </div>
                    <span className="tale-row__go" aria-hidden="true">
                      <Icon name="arrowRight" size={18} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        <footer className="dest-footer">
          <Link to="/explore" className="btn btn--soft">
            {copy.destination.morePlaces}
            <Icon name="arrowRight" size={18} />
          </Link>
          <p className="page-footer__brand">
            {copy.brand.name} · {copy.brand.tagline}
          </p>
        </footer>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={stats.photos}
          index={lightboxIndex}
          onClose={closeLightbox}
          onChange={changeLightbox}
        />
      )}
    </div>
  );
}

import { useCallback, useRef, useState } from "react";
import type { Photo as PhotoType } from "../../types";
import { Photo } from "../ui/Photo";

interface PhotoCarouselProps {
  photos: PhotoType[];
  priority?: boolean;
  label: string;
}

export function PhotoCarousel({ photos, priority = false, label }: PhotoCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const next = Math.max(0, Math.min(photos.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (next !== indexRef.current) {
      indexRef.current = next;
      setIndex(next);
    }
  }, [photos.length]);

  const goTo = useCallback((target: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
  }, []);

  return (
    <div className="carousel">
      <div
        className="carousel__track"
        ref={trackRef}
        onScroll={handleScroll}
        aria-label={`${label} — photo gallery`}
      >
        {photos.map((photo, i) => (
          <div
            className="carousel__slide"
            key={`${i}-${photo.src.slice(-28)}`}
            aria-hidden={i !== index}
          >
            <Photo
              src={photo.src}
              alt={photo.alt}
              width={900}
              sizes="(max-width: 520px) 100vw, 480px"
              priority={priority && i === 0}
            />
          </div>
        ))}
      </div>

      {photos.length > 1 && (
        <div className="carousel__hud">
          <div className="carousel__dots" role="tablist" aria-label="Choose a photo">
            {photos.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Photo ${i + 1} of ${photos.length}`}
                className={`carousel__dot${i === index ? " is-active" : ""}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <span className="carousel__count" aria-hidden="true">
            {index + 1}/{photos.length}
          </span>
        </div>
      )}
    </div>
  );
}

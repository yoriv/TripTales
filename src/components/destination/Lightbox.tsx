import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { copy } from "../../data/copy";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import type { DestinationStats } from "../../types";
import { Icon } from "../ui/Icon";
import { Photo } from "../ui/Photo";

interface LightboxProps {
  photos: DestinationStats["photos"];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({ photos, index, onClose, onChange }: LightboxProps) {
  const entry = photos[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  useLockBodyScroll(true);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus?.();
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") onChange((index + 1) % photos.length);
      else if (event.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, onChange, onClose, photos.length]);

  if (!entry) return null;

  const hasMany = photos.length > 1;
  const goPrev = () => onChange((index - 1 + photos.length) % photos.length);
  const goNext = () => onChange((index + 1) % photos.length);

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={copy.destination.lightboxLabel}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__top">
        <span className="lightbox__count" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          className="icon-btn on-photo"
          onClick={onClose}
          aria-label={copy.destination.closePhoto}
        >
          <Icon name="close" size={20} />
        </button>
      </div>

      <div
        className="lightbox__stage"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null || !hasMany) return;
          const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) < 48) return;
          if (delta < 0) goNext();
          else goPrev();
        }}
      >
        <Photo
          key={`${entry.postId}-${index}`}
          src={entry.photo.src}
          alt={entry.photo.alt}
          width={1400}
          sizes="(max-width: 520px) 100vw, 480px"
          priority
          className="lightbox__photo"
        />
      </div>

      <div className="lightbox__bar">
        <button
          type="button"
          className="icon-btn lightbox__nav"
          onClick={goPrev}
          aria-label="Previous photo"
          disabled={!hasMany}
        >
          <Icon name="chevronLeft" size={22} />
        </button>

        <div className="lightbox__caption">
          <span className="lightbox__mood" aria-hidden="true">
            {entry.mood.emoji}
          </span>
          <div>
            <strong>{entry.postTitle}</strong>
            <small>{entry.photo.alt}</small>
          </div>
        </div>

        <button
          type="button"
          className="icon-btn lightbox__nav"
          onClick={goNext}
          aria-label="Next photo"
          disabled={!hasMany}
        >
          <Icon name="chevronRight" size={22} />
        </button>
      </div>
    </div>,
    document.body
  );
}

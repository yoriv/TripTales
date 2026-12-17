import { copy } from "../../data/copy";
import type { DestinationStats } from "../../types";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";

interface PhotoGridProps {
  photos: DestinationStats["photos"];
  onOpen: (index: number) => void;
}

export function PhotoGrid({ photos, onOpen }: PhotoGridProps) {
  return (
    <section className="section" aria-labelledby="photos-heading">
      <Reveal>
        <header className="section-head">
          <p className="eyebrow">{copy.destination.photosEyebrow}</p>
          <h2 className="section-head__title" id="photos-heading">
            {copy.destination.photosHeading}
          </h2>
          <p className="section-head__sub">{copy.destination.photosSub}</p>
        </header>
      </Reveal>

      <Reveal delay={80}>
        <div className="photo-grid">
          {photos.map((entry, index) => (
            <button
              key={`${entry.postId}-${index}`}
              type="button"
              className={`photo-grid__tile${index === 0 ? " photo-grid__tile--lead" : ""}`}
              onClick={() => onOpen(index)}
              aria-label={`Open photo ${index + 1} of ${photos.length} from “${entry.postTitle}”`}
            >
              <Photo
                src={entry.photo.src}
                alt={entry.photo.alt}
                width={index === 0 ? 800 : 500}
                sizes={index === 0 ? "(max-width: 520px) 66vw, 320px" : "(max-width: 520px) 33vw, 160px"}
              />
              <span className="photo-grid__mood" aria-hidden="true">
                {entry.mood.emoji}
              </span>
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

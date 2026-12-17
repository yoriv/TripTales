import { useRef, useState } from "react";
import type { DragEvent } from "react";
import { copy } from "../../data/copy";
import { optimizeImage } from "../../lib/images";
import { MAX_PHOTOS } from "../../lib/validation";
import type { Photo as PhotoType } from "../../types";
import { Icon } from "../ui/Icon";
import { Photo } from "../ui/Photo";

const MAX_FILE_BYTES = 12 * 1024 * 1024;

interface PhotoUploaderProps {
  photos: PhotoType[];
  onChange: (photos: PhotoType[]) => void;
  error?: string;
}

export function PhotoUploader({ photos, onChange }: PhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = async (fileList: FileList | File[] | null) => {
    const files = Array.from(fileList ?? []);
    if (files.length === 0 || busy) return;

    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) {
      setLocalError(copy.share.photos.errors.limit);
      return;
    }

    const accepted: File[] = [];
    let problem: string | null = null;

    files.slice(0, remaining).forEach((file) => {
      if (!file.type.startsWith("image/")) {
        problem = problem ?? copy.share.photos.errors.type;
      } else if (file.size > MAX_FILE_BYTES) {
        problem = problem ?? copy.share.photos.errors.size;
      } else {
        accepted.push(file);
      }
    });

    if (files.length > remaining) problem = copy.share.photos.errors.limit;

    if (accepted.length === 0) {
      setLocalError(problem ?? copy.share.photos.errors.unreadable);
      return;
    }

    setBusy(true);
    setLocalError(problem);

    const results = await Promise.allSettled(accepted.map((file) => optimizeImage(file)));
    const added: PhotoType[] = [];
    let unreadable = false;
    results.forEach((result) => {
      if (result.status === "fulfilled") added.push({ src: result.value, alt: "" });
      else unreadable = true;
    });

    setBusy(false);
    if (added.length > 0) {
      onChange([...photos, ...added]);
      if (unreadable) setLocalError(copy.share.photos.errors.unreadable);
      else if (!problem) setLocalError(null);
    } else {
      setLocalError(copy.share.photos.errors.unreadable);
    }
  };

  const removeAt = (index: number) => {
    setLocalError(null);
    onChange(photos.filter((_, photoIndex) => photoIndex !== index));
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void handleFiles(event.dataTransfer.files);
  };

  const shownError = localError;
  const remaining = MAX_PHOTOS - photos.length;

  return (
    <div
      className={`uploader${dragging ? " is-dragging" : ""}`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <div className="uploader__grid">
        {photos.map((photo, index) => (
          <div className="upload-tile" key={`${index}-${photo.src.slice(-40)}`}>
            <Photo src={photo.src} alt={photo.alt || `Your photo ${index + 1}`} width={400} sizes="120px" />
            {index === 0 && <span className="upload-tile__cover">{copy.share.photos.cover}</span>}
            <span className="upload-tile__num" aria-hidden="true">
              {index + 1}
            </span>
            <button
              type="button"
              className="upload-tile__remove"
              onClick={() => removeAt(index)}
              aria-label={`${copy.share.photos.remove} ${index + 1}`}
            >
              <Icon name="close" size={15} strokeWidth={2.6} />
            </button>
          </div>
        ))}

        {photos.length < MAX_PHOTOS && (
          <button
            type="button"
            className="upload-add"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            aria-busy={busy}
          >
            {busy ? <span className="spinner" aria-hidden="true" /> : <Icon name="camera" size={22} />}
            <span>{busy ? copy.share.photos.adding : photos.length === 0 ? copy.share.photos.add : copy.share.photos.addMore}</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          void handleFiles(event.target.files);
          event.target.value = "";
        }}
      />

      <div className="uploader__foot">
        <span>{copy.share.photos.hint}</span>
        {remaining > 0 && remaining < MAX_PHOTOS && (
          <strong>{copy.share.photos.remaining(remaining)}</strong>
        )}
      </div>

      {shownError && (
        <p className="field__error" role="alert">
          <Icon name="alert" size={15} />
          <span>{shownError}</span>
        </p>
      )}
    </div>
  );
}

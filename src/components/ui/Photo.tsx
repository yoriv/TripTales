import { useEffect, useRef, useState } from "react";
import { fallbackGradient, photoSrcSet, photoUrl } from "../../lib/photos";
import { Icon } from "./Icon";

interface PhotoProps {
  src: string;
  alt: string;
  /** Rendered width hint for remote image sizing. */
  width?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

type LoadState = "loading" | "loaded" | "error";

export function Photo({ src, alt, width = 900, sizes, priority = false, className = "", imgClassName = "" }: PhotoProps) {
  const [status, setStatus] = useState<LoadState>("loading");
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setStatus("loading");
    const image = imgRef.current;
    if (image?.complete && image.naturalWidth > 0) setStatus("loaded");
  }, [src]);

  return (
    <span
      className={`photo${className ? ` ${className}` : ""}`}
      data-status={status}
      style={{ backgroundImage: fallbackGradient(src) }}
    >
      {status !== "error" && (
        <img
          ref={imgRef}
          className={`photo__img${imgClassName ? ` ${imgClassName}` : ""}`}
          src={photoUrl(src, width)}
          srcSet={photoSrcSet(src)}
          sizes={sizes}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          draggable={false}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
      {status !== "loaded" && status !== "error" && <span className="photo__shimmer" aria-hidden="true" />}
      {status === "error" && (
        <span className="photo__fallback" role="img" aria-label={alt}>
          <Icon name="image" size={24} />
        </span>
      )}
    </span>
  );
}

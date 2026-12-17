import type { CSSProperties } from "react";

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  radius?: string;
  style?: CSSProperties;
}

export function Skeleton({ className = "", width, height, radius, style }: SkeletonProps) {
  return (
    <span
      className={`skeleton${className ? ` ${className}` : ""}`}
      style={{ width, height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  );
}

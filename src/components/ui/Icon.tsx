import type { CSSProperties } from "react";

export type IconName =
  | "home"
  | "compass"
  | "plus"
  | "user"
  | "heart"
  | "bookmark"
  | "sun"
  | "moon"
  | "arrowLeft"
  | "arrowRight"
  | "arrowUp"
  | "close"
  | "check"
  | "mapPin"
  | "camera"
  | "sparkle"
  | "search"
  | "chevronLeft"
  | "chevronRight"
  | "trash"
  | "alert"
  | "refresh"
  | "image";

interface IconProps {
  name: IconName;
  size?: number;
  filled?: boolean;
  strokeWidth?: number;
  className?: string;
  style?: CSSProperties;
}

const FILLABLE: IconName[] = ["heart", "bookmark"];

function IconPaths({ name, filled }: { name: IconName; filled?: boolean }) {
  switch (name) {
    case "home":
      return (
        <>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20h5v-6h4v6h5V9.5" />
        </>
      );
    case "compass":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
        </>
      );
    case "plus":
      return <path d="M12 5v14M5 12h14" />;
    case "user":
      return (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5" />
        </>
      );
    case "heart":
      return (
        <path
          d="M12 20.5S3.5 15.5 3.5 9.3A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 2.7c0 6.2-8.5 11.2-8.5 11.2Z"
          fill={filled ? "currentColor" : "none"}
        />
      );
    case "bookmark":
      return (
        <path
          d="M6 4h12v17l-6-4-6 4V4Z"
          fill={filled ? "currentColor" : "none"}
          strokeLinejoin="round"
        />
      );
    case "sun":
      return (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
        </>
      );
    case "moon":
      return <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />;
    case "arrowLeft":
      return <path d="M19 12H5m6-6-6 6 6 6" />;
    case "arrowRight":
      return <path d="M5 12h14m-6-6 6 6-6 6" />;
    case "arrowUp":
      return <path d="M12 19V5m-6 6 6-6 6 6" />;
    case "close":
      return <path d="M6 6l12 12M18 6 6 18" />;
    case "check":
      return <path d="m5 12.5 4.5 4.5L19 7" />;
    case "mapPin":
      return (
        <>
          <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      );
    case "camera":
      return (
        <>
          <path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
          <circle cx="12" cy="13" r="3.5" />
        </>
      );
    case "sparkle":
      return (
        <>
          <path d="M12 3.5 13.6 8.4 18.5 10l-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6L12 3.5Z" />
          <path d="m18.5 16 .7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" />
        </>
      );
    case "search":
      return (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </>
      );
    case "chevronLeft":
      return <path d="m15 6-6 6 6 6" />;
    case "chevronRight":
      return <path d="m9 6 6 6-6 6" />;
    case "trash":
      return <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />;
    case "alert":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5V13" />
          <circle cx="12" cy="16.5" r="0.6" fill="currentColor" />
        </>
      );
    case "refresh":
      return (
        <>
          <path d="M20 12a8 8 0 1 1-2.3-5.6" />
          <path d="M20 4v5h-5" />
        </>
      );
    case "image":
      return (
        <>
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
          <circle cx="8.5" cy="9.5" r="1.6" />
          <path d="m4 17 5-5 4 4 2.5-2.5L20 18" />
        </>
      );
    default:
      return null;
  }
}

export function Icon({ name, size = 20, filled = false, strokeWidth = 2, className, style }: IconProps) {
  const isFilled = filled && FILLABLE.includes(name);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      data-filled={isFilled ? "true" : undefined}
    >
      <IconPaths name={name} filled={isFilled} />
    </svg>
  );
}

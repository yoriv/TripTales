import { Link } from "react-router-dom";
import { copy } from "../../data/copy";

export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${copy.brand.name} logo`}
      className="brand-mark"
    >
      <defs>
        <linearGradient id="tt-brand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF9A6B" />
          <stop offset="1" stopColor="#E4572E" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="19" fill="url(#tt-brand)" />
      <circle cx="32" cy="29" r="12.5" fill="#FFF6EC" />
      <circle cx="32" cy="29" r="5" fill="#E4572E" />
      <path
        d="M13 46c6.5-5.5 12.5-5.5 19 0s12.5 5.5 19 0"
        fill="none"
        stroke="#FFF6EC"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface BrandProps {
  to?: string;
  className?: string;
}

export function Brand({ to = "/", className = "" }: BrandProps) {
  return (
    <Link to={to} className={`brand${className ? ` ${className}` : ""}`} aria-label={`${copy.brand.name} home`}>
      <BrandMark size={30} />
      <span className="brand__word">
        Trip<em>Tales</em>
      </span>
    </Link>
  );
}

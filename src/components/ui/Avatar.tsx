import type { Author } from "../../types";

interface AvatarProps {
  author: Pick<Author, "name" | "initials" | "colors">;
  size?: number;
  className?: string;
}

export function Avatar({ author, size = 36, className = "" }: AvatarProps) {
  return (
    <span
      className={`avatar${className ? ` ${className}` : ""}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(10, Math.round(size * 0.36)),
        backgroundImage: `linear-gradient(135deg, ${author.colors[0]}, ${author.colors[1]})`,
      }}
      aria-hidden="true"
    >
      {author.initials}
    </span>
  );
}

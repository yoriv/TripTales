import { useEffect, useState } from "react";
import { copy } from "../../data/copy";
import { TAGS } from "../../data/trips";
import { MAX_TAGS } from "../../lib/validation";
import type { TagId } from "../../types";
import { Icon } from "../ui/Icon";

interface TagPickerProps {
  value: TagId[];
  onChange: (tags: TagId[]) => void;
}

export function TagPicker({ value, onChange }: TagPickerProps) {
  const [limitHit, setLimitHit] = useState(false);

  useEffect(() => {
    if (value.length < MAX_TAGS) setLimitHit(false);
  }, [value.length]);

  const toggle = (tagId: TagId) => {
    if (value.includes(tagId)) {
      onChange(value.filter((id) => id !== tagId));
      return;
    }
    if (value.length >= MAX_TAGS) {
      setLimitHit(true);
      return;
    }
    setLimitHit(false);
    onChange([...value, tagId]);
  };

  return (
    <div>
      <div className="tag-picker" role="group" aria-label={copy.share.tags.label}>
        {TAGS.map((tag) => {
          const selected = value.includes(tag.id);
          return (
            <button
              key={tag.id}
              type="button"
              className={`tag-option${selected ? " is-selected" : ""}`}
              aria-pressed={selected}
              onClick={() => toggle(tag.id)}
            >
              <span aria-hidden="true">{tag.emoji}</span>
              {tag.label}
              {selected && <Icon name="check" size={14} strokeWidth={2.8} />}
            </button>
          );
        })}
      </div>
      <p className={`tag-picker__note${limitHit ? " is-warning" : ""}`} role={limitHit ? "alert" : undefined}>
        {limitHit ? copy.share.tags.limit : copy.share.tags.selected(value.length)}
      </p>
    </div>
  );
}

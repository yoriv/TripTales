import { copy } from "../../data/copy";
import { MOODS } from "../../data/trips";
import type { MoodId } from "../../types";
import { Icon } from "../ui/Icon";

interface MoodPickerProps {
  value: MoodId | null;
  onChange: (mood: MoodId) => void;
}

export function MoodPicker({ value, onChange }: MoodPickerProps) {
  return (
    <div className="mood-grid" role="radiogroup" aria-label={copy.share.mood.label}>
      {MOODS.map((mood) => {
        const selected = value === mood.id;
        return (
          <button
            key={mood.id}
            type="button"
            role="radio"
            aria-checked={selected}
            className={`mood-option${selected ? " is-selected" : ""}`}
            onClick={() => onChange(mood.id)}
          >
            <span className="mood-option__emoji" aria-hidden="true">
              {mood.emoji}
            </span>
            <span className="mood-option__label">{mood.label}</span>
            <span className="mood-option__check" aria-hidden="true">
              {selected && <Icon name="check" size={12} strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  );
}

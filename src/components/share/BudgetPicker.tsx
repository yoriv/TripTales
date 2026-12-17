import { copy } from "../../data/copy";
import { BUDGETS } from "../../data/trips";
import type { BudgetId } from "../../types";
import { Icon } from "../ui/Icon";

interface BudgetPickerProps {
  value: BudgetId | null;
  onChange: (budget: BudgetId) => void;
}

export function BudgetPicker({ value, onChange }: BudgetPickerProps) {
  return (
    <div className="budget-grid" role="radiogroup" aria-label={copy.share.budget.label}>
      {BUDGETS.map((budget) => {
        const selected = value === budget.id;
        return (
          <button
            key={budget.id}
            type="button"
            role="radio"
            aria-checked={selected}
            className={`budget-option${selected ? " is-selected" : ""}`}
            onClick={() => onChange(budget.id)}
          >
            <span className="budget-option__top">
              <span className="budget-option__symbol" aria-hidden="true">
                {budget.symbol}
              </span>
              <span className="budget-option__check" aria-hidden="true">
                {selected && <Icon name="check" size={12} strokeWidth={3} />}
              </span>
            </span>
            <span className="budget-option__label">{budget.label}</span>
            <span className="budget-option__hint">{budget.hint}</span>
          </button>
        );
      })}
    </div>
  );
}

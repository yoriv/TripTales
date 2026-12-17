import type { ReactNode } from "react";
import { copy } from "../../data/copy";
import { Icon } from "../ui/Icon";

interface FormFieldProps {
  anchorId: string;
  htmlFor?: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  aside?: ReactNode;
  children: ReactNode;
}

export function FormField({
  anchorId,
  htmlFor,
  label,
  hint,
  error,
  optional = false,
  aside,
  children,
}: FormFieldProps) {
  const labelId = `${anchorId}-label`;
  const labelContent = (
    <>
      {label}
      {optional && <span className="field__optional">{copy.common.optional}</span>}
    </>
  );

  return (
    <div className={`field${error ? " has-error" : ""}`} id={anchorId}>
      <div className="field__head">
        {htmlFor ? (
          <label className="field__label" id={labelId} htmlFor={htmlFor}>
            {labelContent}
          </label>
        ) : (
          <p className="field__label" id={labelId}>
            {labelContent}
          </p>
        )}
        {aside}
      </div>
      {hint && (
        <p className="field__hint" id={`${anchorId}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="field__error" id={`${anchorId}-error`} role="alert">
          <Icon name="alert" size={15} />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

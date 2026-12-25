import React, { useContext, useId } from "react";
import classNames from "classnames";
import { IconChevron } from "../Icons";
import ValidationContext from "../Validation/context";

export type SelectOption = {
  value: string;
  label: string;
};

type Props = {
  className?: string;
  id?: string;
  label?: string;
  ariaLabel?: string;
  hint?: React.ReactNode;
  options: ReadonlyArray<SelectOption>;
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLSelectElement>;
  validation?: string;
  isDisabled?: boolean;
};

function Select({
  className = "",
  id = undefined,
  label = undefined,
  ariaLabel = undefined,
  hint = null,
  options,
  value,
  onChange = () => {},
  validation = undefined,
  isDisabled = false,
}: Props) {
  const generatedId = useId();
  const validationMessageId = useContext(ValidationContext);
  const selectClasses = classNames(className, "gc-select");
  const fieldClasses = classNames("gc-select__field", {
    "gc-select__field--success": validation === "success",
    "gc-select__field--danger": validation === "danger",
  });
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const describedBy = classNames(hint && hintId, validationMessageId);

  return (
    <div className={selectClasses}>
      {label && (
        <label htmlFor={fieldId} className="gc-select__label">
          {label}
        </label>
      )}
      <div className="gc-select__control">
        <select
          id={fieldId}
          className={fieldClasses}
          value={value}
          onChange={onChange}
          disabled={isDisabled}
          aria-label={ariaLabel}
          aria-invalid={validation === "danger" || undefined}
          aria-describedby={describedBy || undefined}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="gc-select__icon" aria-hidden="true">
          <IconChevron />
        </span>
      </div>
      {hint && (
        <div id={hintId} className="gc-select__hint">
          {hint}
        </div>
      )}
    </div>
  );
}

export default Select;

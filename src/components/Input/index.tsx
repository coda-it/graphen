import React, { useContext, useId } from "react";
import classNames from "classnames";
import ValidationContext from "../Validation/context";

type Props = {
  className?: string;
  id?: string;
  type?: string;
  label: string;
  hint?: React.ReactNode;
  validation?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  value?: string;
  placeholder?: string;
  isDisabled?: boolean;
};

function Input({
  className = "",
  id = undefined,
  type = "",
  label,
  hint = null,
  validation = undefined,
  onChange = () => {},
  value,
  placeholder = undefined,
  isDisabled = false,
}: Props) {
  const generatedId = useId();
  const validationMessageId = useContext(ValidationContext);
  const inputClasses = classNames(className, "gc-input");
  const fieldClasses = classNames("gc-input__field", {
    "gc-input__field--success": validation === "success",
    "gc-input__field--danger": validation === "danger",
  });
  const fieldId = id ?? generatedId;
  const hintId = `${fieldId}-hint`;
  const describedBy = classNames(hint && hintId, validationMessageId);

  return (
    <div className={inputClasses}>
      <label htmlFor={fieldId} className="gc-input__label">
        {label}
      </label>
      <input
        id={fieldId}
        className={fieldClasses}
        type={type}
        onChange={onChange}
        value={value}
        placeholder={placeholder}
        disabled={isDisabled}
        aria-invalid={validation === "danger" || undefined}
        aria-describedby={describedBy || undefined}
      />
      {hint && (
        <div id={hintId} className="gc-input__hint">
          {hint}
        </div>
      )}
    </div>
  );
}

export default Input;

import React from "react";
import classNames from "classnames";

type Props = {
  className?: string;
  children: string;
  onClick?: () => void;
  isFull?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
};

function Button({
  className = "",
  onClick = () => {},
  isFull = false,
  isDisabled = false,
  isLoading = false,
  children,
}: Props) {
  const buttonClasses = classNames(className, "gc-btn", {
    "gc-btn--full": isFull,
    "gc-btn--disabled": isDisabled,
    "gc-btn--loading": isLoading,
  });

  return (
    <button
      onClick={onClick}
      className={buttonClasses}
      type="button"
      disabled={isLoading}
      aria-busy={isLoading || undefined}
    >
      {isLoading && <span className="gc-btn__spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

export default Button;

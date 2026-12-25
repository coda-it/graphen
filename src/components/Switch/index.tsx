import React, { useState, useEffect } from "react";
import classNames from "classnames";

type Props = {
  className?: string;
  isSwitched?: boolean;
  type?: "success" | "info" | "danger";
  ariaLabel?: string;
  isDisabled?: boolean;
  onChange?: (arg0: boolean) => void;
};

function Switch({
  className = "",
  isSwitched = false,
  type = undefined,
  ariaLabel = undefined,
  isDisabled = false,
  onChange = () => {},
}: Props) {
  const [isChecked, setIsChecked] = useState(isSwitched);

  useEffect(() => {
    setIsChecked(isSwitched);
  }, [isSwitched]);

  const switchClasses = classNames(className, "gc-switch", {
    "gc-switch--success": type === "success",
    "gc-switch--info": type === "info",
    "gc-switch--danger": type === "danger",
    "gc-switch--disabled": isDisabled,
  });

  return (
    // eslint-disable-next-line jsx-a11y/label-has-associated-control
    <label className={switchClasses}>
      <input
        className="gc-switch__input"
        type="checkbox"
        role="switch"
        aria-label={ariaLabel}
        disabled={isDisabled}
        onChange={(event) => {
          const { checked } = event.target;
          setIsChecked(checked);
          onChange(checked);
        }}
        checked={isChecked}
      />
      <span className="gc-switch__slider" />
    </label>
  );
}

export default Switch;

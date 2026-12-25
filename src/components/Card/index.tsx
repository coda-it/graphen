import React from "react";
import classNames from "classnames";

type Props = {
  className?: string;
  children?: React.ReactNode;
  skin?: string;
  isGradient?: boolean;
  isInteractive?: boolean;
};

function Card({
  className = "",
  children = null,
  skin = "default",
  isGradient = false,
  isInteractive = false,
}: Props) {
  const dialogClasses = classNames(className, "gc-card", {
    "gc-card--default": skin === "default",
    "gc-card--gradient": isGradient,
    "gc-card--interactive": isInteractive,
  });

  return <div className={dialogClasses}>{children}</div>;
}

export default Card;

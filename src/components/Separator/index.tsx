import React from "react";
import classNames from "classnames";

type Props = {
  className?: string;
  isVertical?: boolean;
};

function Separator({ className = "", isVertical = false }: Props) {
  const separatorClasses = classNames(className, "gc-separator", {
    "gc-separator--vertical": isVertical,
  });

  return <div className={separatorClasses} />;
}

export default Separator;

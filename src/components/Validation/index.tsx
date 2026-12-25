import React, { useId } from "react";
import classNames from "classnames";
import ValidationContext from "./context";

type Props = {
  className?: string;
  children?: React.ReactNode;
  type?: string;
  message?: string | null;
};

function Validation({
  className = "",
  children = null,
  type = "success",
  message = null,
}: Props) {
  const messageId = useId();
  const validationClasses = classNames(className, "gc-validation");
  const messageClasses = classNames("gc-validation__message", {
    "gc-validation__message--success": type === "success",
    "gc-validation__message--danger": type === "danger",
  });

  return (
    <div className={validationClasses}>
      <ValidationContext.Provider value={message ? messageId : undefined}>
        {children}
      </ValidationContext.Provider>
      {message && (
        <div
          id={messageId}
          className={messageClasses}
          role={type === "danger" ? "alert" : "status"}
        >
          {message}
        </div>
      )}
    </div>
  );
}

export default Validation;

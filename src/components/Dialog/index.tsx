import React, { useEffect, useId, useRef } from "react";
import classNames from "classnames";

type Props = {
  className?: string;
  children?: React.ReactNode;
  isOverlay?: boolean;
  title?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "small" | "medium";
  ariaLabel?: string;
  closeLabel?: string;
  onClose?: () => void;
};

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

const openDialogs: HTMLElement[] = [];

function Dialog({
  className = "",
  children = null,
  isOverlay = false,
  title = null,
  footer = null,
  size = undefined,
  ariaLabel = undefined,
  closeLabel = "Close",
  onClose = undefined,
}: Props) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const isOverlayRef = useRef(isOverlay);

  useEffect(() => {
    onCloseRef.current = onClose;
    isOverlayRef.current = isOverlay;
  });

  useEffect(() => {
    const dialogElement = dialogRef.current;

    if (!dialogElement) {
      return undefined;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;

    openDialogs.push(dialogElement);
    if (!dialogElement.contains(previouslyFocused)) {
      dialogElement.focus();
    }

    const trapFocus = (event: KeyboardEvent) => {
      const focusableElements = Array.from(
        dialogElement.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((element) => element.getClientRects().length > 0);
      const firstElement = focusableElements[0] ?? dialogElement;
      const lastElement =
        focusableElements[focusableElements.length - 1] ?? dialogElement;
      const { activeElement } = document;
      const isOutside = !dialogElement.contains(activeElement);

      if (
        event.shiftKey &&
        (isOutside ||
          activeElement === firstElement ||
          activeElement === dialogElement)
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (isOutside || activeElement === lastElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      const isTopmost = openDialogs[openDialogs.length - 1] === dialogElement;

      if (!isTopmost || event.defaultPrevented) {
        return;
      }
      if (event.key === "Escape" && onCloseRef.current) {
        event.preventDefault();
        onCloseRef.current();
      }
      if (event.key === "Tab" && isOverlayRef.current) {
        trapFocus(event);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      openDialogs.splice(openDialogs.indexOf(dialogElement), 1);
      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus();
      }
    };
  }, []);

  const isStructured = Boolean(title || footer || size);
  const dialogClasses = classNames(className, "gc-dialog", {
    "gc-dialog--structured": isStructured,
    [`gc-dialog--${size ?? "medium"}`]: isStructured,
  });

  return (
    <>
      <div
        ref={dialogRef}
        className={dialogClasses}
        role="dialog"
        aria-modal={isOverlay || undefined}
        aria-label={ariaLabel}
        aria-labelledby={title && !ariaLabel ? titleId : undefined}
        tabIndex={-1}
      >
        {isStructured ? (
          <>
            {(title || onClose) && (
              <div className="gc-dialog__header">
                {title && (
                  <h2 id={titleId} className="gc-dialog__title">
                    {title}
                  </h2>
                )}
                {onClose && (
                  <button
                    type="button"
                    className="gc-dialog__close"
                    aria-label={closeLabel}
                    onClick={onClose}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                )}
              </div>
            )}
            <div className="gc-dialog__content">{children}</div>
            {footer && <div className="gc-dialog__footer">{footer}</div>}
          </>
        ) : (
          children
        )}
      </div>
      {isOverlay && <div className="gc-dialog__overlay" />}
    </>
  );
}

export default Dialog;

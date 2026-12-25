# ADR 0006: Accessible form controls and dialog frame

## Status

Accepted

## Date

2026-12-25

## Context

CODA-158 prepares Graphen for a consistent UI across consuming applications.
Several controls could not be used without a mouse or were not described to
assistive tech: Switch hid its input with `display: none`, Input never set the
`id` its label pointed to, Validation showed its message on hover only, and
Dialog was a positioned box with no role or focus handling. There was also no
warning status, and applications styled native selects on their own.

## Decision

- Add `$gb-color-warning` and `$gb-color-warning-soft`, and a `warning` Badge type.
- Keep the Switch input in the DOM as a transparent, focusable `role="switch"`
  over a 40x24px track. The `gc-switch__input` and `gc-switch__slider` classes
  stay.
- Render the Validation message inline, always visible. Input and Select read its
  id from a React context and expose it through `aria-describedby`.
- Give Dialog a role, focus handling and Escape support in every case, and a
  standard frame (`title`, `footer`, `size`, close button) only when one of
  `title`, `footer` or `size` is passed. Children-only dialogs keep their markup
  and look.
- Add Select as a styled native `<select>` rather than extending Dropdown: the
  browser supplies the keyboard behavior and the phone picker.
- Make the Card hover state opt-in with `isInteractive`, so static cards do not
  look clickable.
- Darken the active Sidebar text by 16%, as Badge does, to pass 4.5:1.

## Consequences

No prop, class or export is removed. Consumers see visible changes on upgrade:
a smaller Switch, inline validation messages that take up space in the layout,
and no Card hover effect unless they ask for it. A switched Switch without a
`type` is now `$gb-color-primary` instead of grey. Disabled fields keep their
border.

Opening a Dialog now moves focus into it and closing it restores focus. Escape
closes a Dialog only when `onClose` is passed. `useId` requires React 18, which
is already the minimum peer version.

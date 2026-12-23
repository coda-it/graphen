# ADR 0005: Refreshed brand tokens

## Status

Accepted

## Date

2026-12-23

## Context

CODA-153 refreshes the look of Graphen: a cooler blue/ink palette, larger radii
and controls, and softer shadows. Consumers import the SCSS and may override any
`$gb-*` variable, so the refresh has to land without renaming tokens, classes or
props.

## Decision

- Keep every existing token name and change only the defaults of the `$gb-color-*`,
  `$radius-*` and `$gc-shadow-default` variables. The new raw colors are added to
  `_colors.scss`; existing raw colors keep their values.
- Add `$gb-color-text-muted`, `$gb-color-text-subtle`, `$gb-color-border-strong`
  and `$gc-shadow-small`, and use them in components instead of raw greys.
- Derive the `*-soft` colors from their base color with `mix()`, so overriding
  e.g. `$gb-color-danger` also re-tints its soft background.
- Resize Button (32/40/48px), Input (44px), Badge (26px), Card (24px padding),
  SectionHeader and Logo (32px) to the new scale.
- Add two optional props: `Input` `placeholder` and `Separator` `isVertical`
  (`gc-separator--vertical`).
- Tokens stay compile-time Sass values. Dark-theme component colors live only in
  the example page styles; the library itself still ships no dark theme.

## Consequences

No API is removed, but consumers get a visible change on upgrade: components are
larger, and layouts that assumed the old control heights or the 22px logo may need
adjusting. The previous look can be kept by overriding the `$gb-color-*` tokens;
the `$radius-*` and shadow variables are not `!default` and cannot be overridden.

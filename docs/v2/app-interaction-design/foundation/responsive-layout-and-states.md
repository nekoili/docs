---
title: Responsive Layout and Common States
---

# Responsive Layout and Common States

## Responsive primitives

Use logical pixels/dp. Do not branch on `Platform.isWindows`, `Platform.isAndroid`, etc. for layout placement unless a platform capability truly differs.

### Spacing

- Compact page horizontal padding: 12–16dp.
- Medium: 20–24dp.
- Expanded/Wide: 24–32dp.
- Standard vertical section gap: 24dp.
- Card internal padding: 12–16dp.
- Dense metadata row gap: 8dp.

### Content widths

- Long-form text/novel prose: 680–820dp readable width, centered on wider screens.
- Form panel: 420–520dp maximum width.
- Subject/detail main content: up to 1280dp; optional wide secondary pane beyond that.
- Dialogs: 320dp minimum where possible; 560–720dp for complex desktop dialogs.

## Adaptive grids

Subject/collection cover grids use max-card-width behavior rather than hard-coded columns.

Recommended target:

- minimum card width: 108dp;
- preferred card width: 140–180dp;
- poster aspect ratio: approximately 0.70 (7:10);
- horizontal/vertical gap: 12–16dp.

Compact usually yields 3 columns, but very narrow widths may yield 2. Large desktop windows may show 6–9 depending on available content width.

## Master/detail behavior

For pages that naturally split into list and detail:

- Compact/Medium: push detail as a new route.
- Expanded: optional split view when the list remains useful while inspecting details.
- A selected item remains highlighted in the list pane.
- Browser-like Back on desktop moves selection/history appropriately instead of unexpectedly closing the app.

## Standard data states

Every remote-data region implements these states.

### Initial loading

Use skeletons that resemble final content. A thin progress bar is acceptable for short transitions, but avoid indefinite full-page spinners when the page structure is known.

### Incremental loading

Keep existing items visible. Append a small loading row/card at the end of the list. Disable duplicate pagination triggers until the current request finishes.

### Empty

Show:

1. neutral icon/illustration;
2. one-line title describing what is empty;
3. short explanation;
4. a primary action when the user can resolve it, such as Clear filters, Browse subjects, or Retry.

Never show an empty white page.

### Error

Show concise user-facing text, not raw exception strings. Include Retry. If stale data exists, keep it visible and surface the error as an inline banner instead of replacing the page.

### Partial error

If one secondary section fails (for example relations on Subject Detail), keep the rest of the page usable. The failed section gets its own Retry action.

### Offline

Show cached data when available. Network-dependent actions communicate why they are disabled. Writes are not silently queued unless the app explicitly supports durable offline sync.

## Standard interaction states

Buttons and interactive cards support:

- enabled;
- hover (desktop);
- focused (keyboard);
- pressed;
- loading;
- disabled.

A loading button keeps its width, shows a small progress indicator, and prevents duplicate submission.

## Refresh behavior

- Compact touch lists: pull-to-refresh from scroll position zero.
- Desktop: toolbar refresh action; optional `Ctrl/Cmd+R` if the embedding environment permits.
- Refresh does not clear currently visible data before the response arrives.
- Changing a filter starts a fresh query and resets pagination, but the prior grid may remain with a subtle loading overlay until the new first page returns.

## Selection and context actions

Touch long-press and desktop right-click open the same semantic context menu where applicable. Hover-only actions must also be reachable through focus or a visible overflow button.

Context menu location:

- touch: bottom sheet for more than 3 actions, compact popup for 1–3;
- desktop: anchored context menu at pointer/keyboard target.

## Forms

- Labels remain visible when fields contain values.
- Validation is shown after user interaction or submit, not immediately on page load.
- Server errors appear near the form summary and field-specific errors bind to the relevant field.
- `Enter` submits simple forms when safe; multiline fields keep Enter for new lines.
- Password visibility toggle has an accessible label that changes between Show password and Hide password.

## Dialog policy

Use dialogs for confirmation, short selections, and blocking decisions. Use sheets/panes for multi-step configuration.

Destructive confirmation dialogs contain:

- explicit action in the title, e.g. `Remove from collection?`;
- object name where useful;
- Cancel as the safe/default action;
- destructive action visually distinct and keyboard reachable.

## Toast/snackbar policy

Use transient messages for completion feedback such as `Saved` or `Added to collection`. Do not use a toast as the only place for validation errors, critical failures, or navigation state.

## Text and truncation

- Titles: max 2 lines in cards, 3 lines in compact detail hero.
- Metadata values: wrap where meaning matters; otherwise ellipsis with tooltip on desktop.
- Summary text is never permanently truncated on the detail page; use collapsible `Show more` only when the initial section would dominate the screen.

## Images

- Use aspect-ratio placeholders to avoid layout shift.
- Image loading failure shows a stable placeholder with semantic text.
- NSFW: obey setting `hide/blur/show`; always retain an `NSFW` text badge if visible.
- Long-press/right-click poster can expose `View image` where useful; this is secondary to opening the content item.

## Accessibility and motion

Honor reduced-motion settings by shortening/removing non-essential animations. Ensure contrast is sufficient in light and dark themes. Dynamic type/text scaling must not clip controls; when labels no longer fit horizontally, layout wraps vertically instead of shrinking text below readable sizes.
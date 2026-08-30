---
title: Novel Reader
---

# Novel Reader

## Entry

Opened from a Novel subject, chapter selection, or History resume. It receives subject ID, chapter ID, and a stable reading-position anchor when possible.

## Layout

### Compact

Full-height reading surface with 16–24dp side padding. Controls are overlays so the prose receives maximum vertical space.

### Medium/Expanded

Center the prose column at 680–820dp readable width. A chapter navigation pane may appear on the left on Expanded/Wide; otherwise it opens as a drawer/sheet.

The background may extend full-window while the text column remains constrained.

## Top controls

When visible:

- Back;
- subject/chapter title;
- chapter list;
- appearance/settings;
- overflow.

Controls auto-hide after scrolling/reading inactivity and return on center tap/click or pointer movement near the top edge.

## Text content

Render chapter title then body. Preserve paragraphs, line breaks, emphasis, and safe inline formatting supported by the source. Strip/neutralize unsafe executable HTML.

Default typography:

- readable serif/sans preset depending on locale;
- body line height around 1.6–1.9;
- paragraph spacing consistent but not excessive;
- no justified text by default for scripts where it harms readability.

## Reading-position persistence

Prefer a semantic anchor (chapter + paragraph/block ID/offset) over raw scroll pixels. If only raw text is available, persist chapter + normalized scroll fraction with enough safeguards for font-size changes.

Save progress:

- periodically with rate limiting;
- after substantial scroll;
- on chapter switch;
- app background;
- reader exit.

On resume, restore after layout completes and show a small `Resumed from last position` snackbar only when the jump would otherwise be surprising.

## Reading interactions

Compact:

- vertical scroll is primary;
- center tap toggles controls;
- left/right edge taps may navigate chapters only if enabled in settings to avoid accidental changes.

Desktop:

- wheel/trackpad scroll;
- PageUp/PageDown scroll by viewport;
- Home/End go to chapter start/end;
- Left/Right changes chapter only when focus is not in a selectable/search field and the preference is enabled.

Text selection/copy is allowed unless the source/license layer explicitly disallows it.

## Chapter list

Grouped list showing sequence, title, read state, current marker, and saved progress when partial.

Current chapter auto-scrolls into view when the panel opens. Search within chapters appears for long novels.

Selecting a new chapter saves current progress before navigation.

## Appearance settings

Open as bottom sheet on Compact and side panel/dialog on desktop.

Controls:

- font family preset;
- font size slider with reset;
- line height;
- paragraph spacing;
- text column width on desktop;
- theme: System, Light, Sepia, Dark, Black;
- brightness only if app-level control is appropriate on the platform;
- keep screen awake;
- optional page-turn vs continuous scroll mode if implemented reliably.

A preview sample appears at top of the settings panel where space allows. Changes apply immediately and persist.

## Search in chapter

Optional but recommended:

- `Ctrl/Cmd+F` opens in-chapter search on desktop;
- Compact exposes Search in overflow;
- show match count and next/previous controls;
- highlight matches without permanently changing stored content.

Closing search restores normal reading focus.

## Chapter completion

Reaching the end does not instantly switch chapters. Show an end-of-chapter surface with:

- chapter complete indicator;
- Next chapter primary action;
- Previous chapter secondary action when useful;
- Back to subject.

Mark finished when the end is reached or the user explicitly marks it, according to history policy.

## Errors

Content-load failure shows Retry and Back. If cached text exists, continue reading and show an offline banner. Appearance/settings failure must never block reading.
---
title: Comic Reader
---

# Comic Reader

## Entry

Opened from a Comic subject's Start/Continue Reading action, Episode Browser chapter selection, or History resume.

The reader receives subject ID, optional chapter ID, page/progress position, and resource context.

## Default reading mode

Default to vertical continuous reading on Compact because it works well for phone screens. Also support page-by-page modes when practical:

- vertical continuous;
- single page horizontal;
- dual page on sufficiently wide screens.

Persist preferred mode per user/device.

## Visual layers

1. reader background;
2. page images/content;
3. transient tap zones;
4. top app bar overlay;
5. bottom progress/navigation overlay;
6. chapter/settings panels.

Controls auto-hide while reading and reappear on center tap/click or pointer movement near screen edges on desktop.

## Top bar

- Back;
- subject title / chapter title;
- chapter selector;
- settings/overflow.

Long titles truncate but full text appears in tooltip on desktop.

## Page rendering

Each page:

- preserves natural aspect ratio;
- centers horizontally;
- uses progressive/loading placeholder with known dimensions;
- retries failed image independently;
- does not shift already-visible pages when later pages load.

For vertical mode, prefetch a limited number of pages ahead and release far-away decoded images to control memory.

## Reading progress

Bottom overlay shows:

- current page / total pages when total is known;
- chapter progress;
- draggable page slider for page-based resources;
- previous/next chapter actions.

In vertical continuous mode, current page is derived from the page nearest the reading anchor rather than raw scroll pixels.

Persist progress periodically, on chapter switch, app background, and reader exit.

## Touch gestures

Vertical mode:

- single tap center -> toggle controls;
- swipe/scroll vertically -> read;
- optional edge tap left/right -> previous/next page anchor only if enabled;
- pinch zoom -> zoom current page/content where technically reliable.

Horizontal mode:

- swipe left/right -> next/previous page;
- tap left/right zones -> previous/next page;
- center tap -> controls.

Gestures must not accidentally trigger navigation while zoomed and panning.

## Desktop controls

- mouse wheel: vertical scroll in vertical mode;
- Left/Right or PageUp/PageDown: previous/next page in paged mode;
- Up/Down/PageUp/PageDown: scroll in vertical mode;
- `F`: fullscreen/immersive;
- `Esc`: close settings, then exit fullscreen, then reveal controls/back behavior.

## Chapter panel

List chapter groups and chapters with:

- sequence/title;
- read/finished state;
- current indicator;
- download/cache state if offline caching is later supported.

Selecting a chapter preserves the outgoing chapter progress, loads the new chapter, and positions at saved progress or start.

## Reader settings

- reading mode;
- reading direction for horizontal mode (LTR/RTL where applicable);
- page gap: None/Small/Comfortable;
- background: Light/Dark/Black/System;
- keep screen awake toggle;
- image fit: Width/Fit page/Original where meaningful.

Settings changes apply live and persist.

## Chapter completion

Reaching the final page and advancing beyond it marks the chapter finished. Show a lightweight end-of-chapter panel:

- chapter complete;
- Next chapter primary action;
- Back to subject;
- optional mark subject progress based on chapter completion.

Do not trap the user in an endless blank scroll after the final page.

## Errors

Single page failure: show retry placeholder for that page only.

Chapter resource failure: full reader error with Retry, Choose another resource, Back.

Offline after pages are loaded: keep loaded/cached pages and indicate that further pages may fail.
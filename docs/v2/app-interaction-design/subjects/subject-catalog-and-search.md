---
title: Subject Catalog and Global Search
---

# Subject Catalog and Global Search

## Subject Catalog

### App bar

Left to right:

- Compact: optional menu button, title `Subjects`;
- desktop: title `Subjects`;
- right actions: Search icon, Filter icon on Compact when filters are not inline, Refresh in overflow/desktop toolbar.

Search icon opens Global Search. It does not merely focus the catalog-name filter because global search may search broader metadata.

### Filter region

Supported filters:

| Filter | Values / UI |
| --- | --- |
| Keyword | text field; subject Chinese/native name; submit with Enter/Search |
| Type | All + server-supported subject types (Anime, Comic, Game, Music, Novel, Other as available) |
| NSFW | All, Normal, NSFW |
| Year | All, explicit recent years, ranges/decades for older content |
| Season | All, Jan, Apr, Jul, Oct for seasonal media |
| Status | All, Finished, Airing/Serializing when backend supports it |
| Sort | Relevance/default, Recently aired, Recently updated |

Compact: show a one-line filter summary under the app bar and open the full filter set in a bottom sheet. The sheet uses section labels and chips/segmented controls. `Apply` runs one query; `Reset` returns to defaults.

Medium: filters may appear as a collapsible panel above the grid.

Expanded/Wide: use an optional 240–280dp filter sidebar. The sidebar is collapsible; collapsing it does not reset selections.

If the old inline filter panel is retained for familiarity, scrolling downward may compact it to a sticky filter-summary bar rather than completely hiding all evidence of active filters.

### Active filter summary

Below the app bar show active-filter chips only when non-default filters exist. Each chip includes a remove action. A `Clear all` action resets filters and reloads page 1.

### Result summary

Above the grid:

- left: result count when known, e.g. `414 subjects`;
- right desktop: optional density toggle (Comfortable/Compact) and sort control;
- Compact sort remains inside filter sheet unless high-frequency usage justifies a top control.

### Subject card

Each card contains:

1. poster cover in a 7:10 container;
2. NSFW badge when applicable and allowed to display;
3. optional progress badge if user has history/collection progress;
4. title: prefer localized/Chinese name when non-empty, otherwise native name; max 2 lines;
5. optional one-line metadata: type + year, only when card width >= 140dp.

Primary tap/click opens Subject Detail.

Long-press/right-click context actions:

- Open;
- Add/change collection status;
- View cover;
- Copy subject link (desktop/where clipboard available).

Hover on desktop may reveal the overflow button but must not shift layout.

### Pagination

Use infinite pagination for touch and scroll-heavy layouts. Request the next page near the end, not only after the user hits the exact bottom. Desktop may also expose page count/result count but should keep scrolling continuity.

Changing any filter resets page to 1, clears `hasMore`, and cancels/ignores stale outstanding requests.

### Catalog states

- Loading: poster skeleton grid + filter controls usable if already known.
- Empty with no filters: `No subjects yet.`
- Empty with filters: `No subjects match these filters.` + `Clear filters`.
- Error: keep stale results if available + inline retry banner.
- NSFW hidden: hidden cards do not leave blank grid holes.

## Global Search

Global Search is a dedicated route/modal optimized for rapid lookup.

### Entry

- Search icon from Subjects;
- `Ctrl/Cmd+K` globally on desktop;
- grouped navigation item `Global Search`.

### Layout

Compact: full-screen route with back button, autofocus search field, results below.

Desktop: centered command-palette style surface up to ~760dp wide for quick search; selecting `Advanced search` transitions to a full page if more controls are required.

### Search field

- leading search icon;
- trailing clear button when non-empty;
- debounce 250–350ms for typeahead;
- Enter immediately submits current query;
- Esc first clears suggestions/selection, then closes the search surface.

### Suggestions and recent searches

Before typing:

- recent searches stored locally, maximum ~10;
- each recent item can be removed;
- optional recent subjects/history shortcuts.

While typing:

- show top matching subjects;
- keyboard Up/Down changes highlighted result;
- Enter opens highlighted result;
- mouse hover changes highlight without stealing text-field focus.

### Search result row/card

Contains cover thumbnail, primary title, secondary/native title if distinct, type, year/air date, and NSFW badge where applicable. Desktop rows are dense; Compact may use small horizontal cards.

### Search failure

Search errors do not close the search surface or erase the typed query. Show retry below the field. Offline mode may search locally cached recent content and label results as limited/offline.
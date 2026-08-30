---
title: Subject Detail
---

# Subject Detail

## Entry

Opened from Subject Catalog, Collections, Search, History, deep links, or related-subject cards.

Route identity is the subject ID. Loading a new subject on the same route must cancel/ignore responses belonging to the previous ID.

## App bar

Left: Back.

Title behavior:

- while scrolled at top: app bar may use a short `Subject` label or transparent treatment;
- after hero header scrolls away: show the resolved subject title in the app bar.

Right actions, priority order:

1. overflow menu;
2. external/admin link when available and user is authorized;
3. share/copy deep link where supported.

Do not permanently show a Home button when normal back navigation exists.

## Hero section

### Compact

Two-column horizontal hero:

- left: poster, 112–128dp wide, 7:10 ratio;
- right: title block and compact metadata.

Title block fields from top to bottom:

1. display title: localized/Chinese name if non-empty, else native name;
2. alternate/native name when distinct;
3. type badge;
4. air/publication date chip or year;
5. episode/chapter count: `12 episodes`, `48 chapters`, etc. based on content type;
6. NSFW badge when applicable.

### Medium/Expanded

Poster grows to roughly 180–240dp. The right side can include summary excerpt and action buttons. Wide mode may use a backdrop/background image if reliable assets exist, but text contrast and performance take priority.

## Primary action row

Left cluster: **Collection status** button.

Right cluster: a content-type-specific primary action.

Collection status states:

- Not collected;
- Wish;
- Doing/In progress;
- Done;
- Shelved;
- Discarded.

Activating the collection button opens a menu/sheet with all statuses and `Remove from collection`. The current status is visibly selected. Changing status uses optimistic UI only if rollback is implemented; otherwise show small progress in the button and update after success.

Primary content action:

| Subject type | Button |
| --- | --- |
| Anime/Video-capable | `Continue watching` or `Start watching` |
| Comic | `Continue reading` / `Start reading` |
| Novel | `Continue reading` / `Start reading` |
| Music | `Play` or `Open music` if playable resources exist |
| Game/Other | no fake play button; show resource/info action only if meaningful |

If no playable resource exists, disable the video action and label it `No episode resources` rather than leaving an apparently broken button.

## Progress strip

When history exists, show a compact progress card below actions:

- last episode/chapter name;
- last position, e.g. `18:42 / 24:10` or `Chapter 14`;
- relative last-played/read time;
- `Resume` action.

Hide the strip when there is no progress.

## Detail sections

Use tabs on Compact/Medium and a two-column/sectioned layout on Wide where that improves scanability.

Required sections:

### Overview

- full summary/description;
- collapsed after a sensible height on Compact with `Show more/Show less`;
- preserve paragraph breaks.

### Information

Parse `infobox` into label/value rows where possible instead of rendering an opaque raw text block.

Example fields when present: original name, localized name, aliases, type, release/air date, end date, episode count, staff, publisher/studio, platform, region, language, official site.

Unknown fields from server metadata should still render as generic label/value rows.

### Episodes / Chapters

Show a preview of recent/next items and a `View all` action. The full interaction is specified in Episode Browser.

### Relations

Group relations by relation type. Each relation group contains horizontal subject cards with cover + title. Selecting a relation opens the related subject on a new route.

If only one relation group exists, do not add a redundant nested tab layer.

## Content-type adaptations

### Comic

Replace episode terminology with chapter/volume where backend data permits. `Start reading` opens Comic Reader and chooses the first unread item; `Continue reading` restores the saved position.

### Novel

Use chapter terminology. Long textual metadata must keep readable line lengths on desktop.

### Music

If the subject itself represents an album/collection, show track information and allow play-all/shuffle when playable audio resources are available.

## Loading strategy

Load subject core data first. Relations, collection status, episode records, and progress may load independently afterward. Render the hero as soon as core data is ready instead of blocking the entire page on secondary calls.

Each secondary section has its own skeleton/error state.

## NSFW behavior

If user preference is `hide NSFW subject detail`, entering an NSFW subject displays a guarded screen instead of the poster/details:

- `This subject is marked NSFW.`
- Back action;
- optional `Show once` only if policy/settings allow it.

The guard must also apply to deep links.

## External console link

When the authenticated user can access the server console, overflow action `Open in Console` launches the server's subject detail URL externally. If launch fails, show a persistent snackbar with the URL copy action rather than a raw exception.

## Error and not found

404: `Subject not found` with Back and Go to Subjects.

Network error with cached data: display cached content plus offline banner.

Network error with no cached data: page-level error with Retry.
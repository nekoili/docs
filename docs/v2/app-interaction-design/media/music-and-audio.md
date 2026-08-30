---
title: Music Library and Audio Now Playing
---

# Music Library and Audio Now Playing

## Music Library

Music is a root destination.

### App bar / toolbar

Title `Music`.

Actions:

- Search;
- sort/filter;
- overflow with refresh and queue actions.

Desktop may show Search inline in the toolbar.

### Library modes

Use tabs/segmented navigation only for modes backed by actual data. Recommended order:

1. Tracks;
2. Albums/Subjects;
3. Artists if metadata quality supports it;
4. Playlists only when server/client playlist support exists.

Do not render empty placeholder tabs for unsupported models.

### Track row

Fields:

- artwork thumbnail or subject cover fallback;
- track title;
- artist/creator;
- album/subject title;
- duration;
- optional track number;
- overflow menu;
- playing indicator for current track.

Compact hides low-priority metadata before truncating the title. Desktop can use a table-like layout with sortable columns.

Tap/click a track starts playback and builds a queue from the current filtered/sorted view. Overflow actions: Play next, Add to queue, Open subject, Track info.

### Album/subject card

Cover, title, creator/artist where known, track count. Open displays album/subject track list with Play all and Shuffle.

### Queue creation

When starting from a list, capture stable track IDs in current order. Loading more items may append to the queue only if the user has not manually edited it and product behavior explicitly enables this; otherwise keep the queue deterministic.

## Mini-player

Visible across non-immersive root/child pages whenever an audio queue exists.

Compact mini-player layout:

- 40–48dp artwork;
- title + artist one/two-line area;
- play/pause;
- optional next;
- thin progress bar along top or bottom.

Tap the body opens Audio Now Playing. Swiping down does not accidentally dismiss active playback. Closing playback is an explicit queue/stop action in overflow.

Desktop mini-player may be integrated at the bottom of the navigation/content shell with previous/play/next and volume.

## Audio Now Playing page

### Compact layout

Top: Back + overflow.

Main vertical stack:

1. large square artwork, max ~70% of page width;
2. track title;
3. artist;
4. album/subject link;
5. progress slider with current/total time;
6. primary transport row: previous, play/pause, next;
7. secondary row: shuffle, repeat, queue, volume/device where applicable.

### Expanded layout

Two-column arrangement:

- left: artwork;
- right: metadata, seek, controls, queue preview.

Wide can show queue as a persistent right pane.

## Queue panel

Each row: drag handle on touch/desktop where reordering is supported, title, artist, duration, current indicator, remove action.

Interactions:

- tap row -> play it;
- drag -> reorder;
- swipe-to-remove only on touch and only with Undo;
- right-click -> Play next / Remove / Open subject.

`Clear queue` requires confirmation if it would stop current playback; otherwise preserve current item and clear upcoming items depending on chosen semantics.

## Playback controls

- previous: restart current track if position > configurable threshold (e.g. 3s), otherwise go to previous;
- next: skip to next;
- repeat: Off -> All -> One;
- shuffle: toggle while preserving current track;
- seek updates progress and persists listening state if server history supports audio.

Hardware media keys should map to play/pause/previous/next on supported desktop/mobile platforms.

## Background playback

On mobile, audio continues when app backgrounds unless user stops it. Expose OS media notification/control-center metadata: artwork, title, artist, play/pause/next/previous. Handle audio focus interruptions according to platform conventions.

## Loading and error

Track transition shows a small buffer indicator without blanking the whole page. If a track fails, show `Unable to play this track` with Retry and Skip. Do not silently loop on the same failing track forever.
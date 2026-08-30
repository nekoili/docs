---
title: Episode Browser and Resources
---

# Episode Browser and Episode Resources

## Purpose

The Episode Browser is the selection and launch surface between Subject Detail and the player/reader. It exposes episode/chapter grouping, progress, resource choice, subtitle availability, and play/read actions without forcing those concerns into Subject Detail.

## App bar

- Back;
- subject title (ellipsized);
- optional search/filter episode action for very large episode sets;
- overflow: mark all watched/read, clear progress, copy subject link where supported.

Destructive history actions require confirmation.

## Header

Compact header fields:

- small subject poster thumbnail;
- subject title;
- progress summary, e.g. `7 of 12 watched`;
- primary `Continue` button when a resumable episode exists.

Expanded mode may place this in a fixed left master pane alongside episode groups.

## Episode group selector

If more than one episode group exists (MAIN, SP, OVA, custom groups, volumes, etc.), display segmented tabs/chips at the top. If only one group exists, hide the selector.

Changing group preserves scroll position per group during the current session.

## Episode item

Each row/card displays:

1. sequence label, e.g. `EP 03`, `SP 01`, `Ch. 14`;
2. episode/chapter name;
3. optional air/release date;
4. progress indicator;
5. resource availability indicator;
6. watched/read state icon;
7. overflow actions.

Progress states:

- not started;
- in progress with percentage/time;
- finished.

Finished state must use icon/text semantics, not just faded color.

## Layout

Compact: vertical list. Large touch targets make episode selection easy.

Medium: two-column card/list if names remain readable.

Expanded/Wide: left group/episode list + right selected-episode details panel. Clicking a row selects it; double click may immediately play on desktop only when the user has a default resource and no ambiguity.

## Selected episode details

When an episode is selected, show:

- full episode name and sequence;
- progress + last played time;
- list of playable resources;
- available external subtitles known before playback;
- `Play`/`Read` primary action;
- `Play from beginning` secondary action when progress exists;
- `Mark watched/read` toggle/action.

## Resource list

Each resource row contains:

- file/display name;
- container/extension when known;
- resolution/codec/bitrate/duration when available;
- source/attachment label;
- optional language/audio hint;
- availability/error badge.

If exactly one playable resource exists, Play uses it directly.

If multiple resources exist:

- remember the user's last resource choice per episode only when stable IDs exist;
- otherwise Play opens a resource selector sheet/dialog;
- selecting a resource can optionally set `Use as preferred quality/source` where future episodes have comparable metadata.

Unavailable resources remain visible with reason when useful for troubleshooting but cannot be selected.

## Subtitles before playback

When subtitle attachments are known, display count and languages if available. Detailed track switching occurs in Video Player.

Do not block playback solely because subtitle metadata fails to load.

## Launch behavior

On Play:

1. resolve resource access URL;
2. show inline launch progress on the selected episode;
3. open Video Player/Audio Player/Reader with subject, episode, resource, and resume position context;
4. if access URL resolution fails, remain on Episode Browser and show error with Retry/Choose another resource.

## History writes

Opening a resource creates/updates progress only after actual media progress begins, not just when the user taps Play. Finishing near the end marks the episode finished according to a configurable threshold (for example >= 90–95% or explicit player completion event).

Manual `Mark watched/read` is immediate and reversible from the item menu.

## Empty states

- no episodes/chapters: `No episodes available.`
- episodes exist but no resources: list remains visible; header explains `Episodes have no playable resources yet.`
- selected group empty: group-specific empty state.

## Keyboard

Desktop:

- Up/Down selects adjacent episode;
- Enter opens/plays selected episode according to resource ambiguity;
- Space must not start playback while a text filter field has focus;
- `Ctrl/Cmd+F` focuses episode filter on very large lists.
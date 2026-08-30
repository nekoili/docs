---
title: Video Player
---

# Video Player

## Entry and mode

Video Player opens from Episode Browser, Subject Detail resume, or History. It receives subject ID, episode ID, resource ID/access URL, resume position, and known subtitle context.

The player is immersive. Root navigation is hidden. On exit, restore the previous app orientation/window mode and return to the originating page with updated progress.

## Core visual layers

From back to front:

1. video surface;
2. danmaku/bullet-comment layer;
3. gesture feedback overlays (seek/volume/brightness where supported);
4. buffering indicator;
5. top controls;
6. center play/pause feedback;
7. bottom transport controls;
8. modal sheets/panels for tracks, episode list, danmaku, playback settings.

Danmaku must never render behind the video or above modal configuration sheets.

## Initial state

- black/background video surface;
- centered loading indicator while media initializes;
- title in top overlay when controls are visible;
- no fake progress until duration is known.

If resume position exists and is meaningfully greater than the start, show `Resume from 18:42?` with `Resume` as primary and `Start over` as secondary. This prompt may be skipped if the user has enabled auto-resume.

## Top control bar

Visible only when controls are shown.

Left to right:

- Back;
- subject/episode title, max 1 line;
- optional connection/quality indicator;
- desktop window actions: PiP/always-on-top where supported;
- overflow/settings.

Top and bottom bars fade together after inactivity (about 3–5s) while playing. They remain visible while paused, while pointer is over controls on desktop, or while any settings panel is open.

## Center interactions

Tap/click video toggles control visibility.

Double tap on Compact:

- center: play/pause;
- left zone: seek backward 10s;
- right zone: seek forward 10s;
- show transient seek amount feedback.

Desktop double-click toggles fullscreen unless this conflicts with the selected desktop convention; Space remains play/pause.

## Bottom transport bar

From top to bottom:

### Seek row

- current time label;
- seek slider/progress bar;
- buffered portion when available;
- total duration label.

Dragging shows a preview tooltip with target timestamp. Seek requests are throttled while dragging and commit on release to avoid flooding VLC/native bridge calls.

### Action row

High priority actions:

- play/pause;
- previous/next episode when available;
- volume/mute on desktop; system volume gesture may be used on mobile;
- playback speed;
- episode list;
- audio track;
- subtitle track;
- danmaku;
- fullscreen;
- PiP on supported desktop/platforms.

Compact may place secondary actions in a `More` sheet to avoid tiny hit targets.

## Keyboard and pointer controls

Desktop/hardware keyboard:

| Key | Action |
| --- | --- |
| Space | play/pause |
| Left / Right | seek -5s / +5s |
| Shift + Left / Right | seek -30s / +30s |
| Up / Down | volume +5% / -5% |
| M | mute |
| F | toggle fullscreen |
| P | toggle PiP/always-on-top mode when supported |
| Esc | close panel, then exit fullscreen, then show/close controls according to state |

Mouse wheel over the video changes volume only if this does not conflict with OS convention; otherwise no wheel binding.

## Buffering

When playback stalls:

- keep last video frame when possible;
- show centered indeterminate spinner after a short delay to avoid flashing for tiny stalls;
- controls remain usable;
- seeking while buffering cancels/updates the pending target appropriately.

## Audio track panel

Open as bottom sheet on Compact, side panel/dialog on desktop.

Each row:

- track language/name;
- codec/channels when known;
- selected checkmark.

Selecting a track applies immediately and closes the panel by default. If switching takes time, show per-row progress. Failed switch leaves previous track selected and shows an inline error.

## Subtitle panel

Sections:

1. `Off`;
2. embedded subtitle tracks;
3. external/server subtitle tracks;
4. optional `Load local subtitle` on platforms where file access is supported.

Each track shows language, title/file name, format where known. Current selection has a checkmark.

Subtitle settings subpage/sheet:

- font size;
- vertical position;
- text/background/outline presets;
- delay offset with reset.

Settings persist globally unless explicitly marked `This video only`.

## Danmaku panel

Controls:

- master enable switch;
- opacity slider;
- font-size slider/presets;
- display area/density;
- speed;
- type filters (top, bottom, scrolling) if supported;
- time offset;
- reload/match source action when metadata match is uncertain.

Danmaku seek behavior: after seek, clear stale on-screen comments and rebuild the active comment window from the new timestamp so comments do not burst or repeat incorrectly.

No danmaku data is a valid state; show `No danmaku available` without blocking playback.

## Episode panel

Shows episode list with current episode highlighted, progress indicators, and resource state. Selecting another episode starts transition after resolving its resource. If current playback has unsaved progress, persist progress before switching.

## Playback speed

Presets: 0.5x, 0.75x, 1.0x, 1.25x, 1.5x, 2.0x plus custom if VLC supports it reliably. Current speed is visible in the menu. Default is 1.0x; persistence can be user-configurable.

## Progress persistence

Update progress periodically and on pause, seek completion, episode switch, app background, and player exit. Rate-limit network writes. Mark finished near completion using the same threshold policy documented in Episode Browser.

## Mobile orientation

- respect system rotation setting where possible;
- entering explicit fullscreen may rotate landscape for video if user preference allows;
- leaving restores prior orientation constraints;
- notches/cutouts use safe insets for controls, not for the video surface itself.

## Desktop fullscreen and PiP

Fullscreen removes app chrome and uses the target monitor. PiP/always-on-top creates or resizes to a compact player surface with minimal controls. Exiting PiP restores the previous normal window bounds and always-on-top state.

## Error states

- resource URL failed: error overlay with Retry and Choose another resource;
- decoder/codec error: explain playback failed and offer technical details/copy diagnostics;
- subtitle failure: non-blocking, playback continues;
- danmaku failure: non-blocking;
- network disconnected: reconnecting overlay while retrying where safe.

Never navigate away automatically on a recoverable playback error.
---
title: App Shell and Navigation
---

# App Shell and Navigation

## Purpose

The app shell owns authenticated navigation, global status surfaces, route restoration, keyboard shortcuts, deep links, and responsive navigation placement. Content pages must not implement their own unrelated root navigation.

## Shell regions

### Compact

From top to bottom:

1. **System status area** — platform controlled; respect safe areas.
2. **Page app bar** — 56dp baseline height; page title; page-specific actions; menu action when secondary navigation is needed.
3. **Page body** — occupies all remaining height; individual pages own scrolling.
4. **Mini-player** — optional, above the bottom navigation when audio is active; 56–64dp high.
5. **Bottom navigation** — Collections, Subjects, Music, Me.

The bottom navigation stays visible on root pages and is hidden on immersive routes such as video player, comic reader, and novel reader. It is also hidden when the software keyboard would otherwise leave insufficient working height.

### Medium

Use a left `NavigationRail` with the four primary destinations. Secondary destinations live in a grouped drawer opened from the rail menu icon. The rail may show labels when width allows.

### Expanded and Wide

Use a persistent navigation pane on the left. The pane has:

- Ikaros logo/name area;
- optional server label and connection-status dot;
- four subsystem groups;
- account avatar at the bottom;
- collapse-to-rail control.

The content area uses a separate page app bar and never scrolls the navigation pane with page content.

## Group behavior

Groups: **Library**, **Collections**, **Media**, **Account**.

Each group header contains an icon, group label, and chevron. Initial state is collapsed. Clicking the header expands only that group without navigating. `Enter` and `Space` activate the focused group header. Right arrow expands; left arrow collapses. Screen readers announce group name and expanded/collapsed state.

Expanded group items are indented one level. The active route gets a selected container/indicator and semibold label. If the active route belongs to a collapsed group after route restoration, that group expands automatically for the session so the current destination remains visible.

## Root destinations

| Destination | Root content | Reselect behavior |
| --- | --- | --- |
| Collections | Subject collection page | scroll to top; second reselect within 1s refreshes |
| Subjects | Subject catalog | scroll to top; preserve filters |
| Music | Music library | scroll to top; keep queue |
| Me | Profile & settings | scroll to top |

Switching root destinations preserves each page's scroll offset, filters, selected tabs, and already-loaded data while the shell remains alive.

## Page app bar

The app bar is page-owned but follows the shell contract.

Left area:

- root page: page title; optional menu button in Compact;
- child page: back button first; optional Home action is not shown unless the route is entered externally/deep-linked and has no useful back stack.

Center/title area:

- Compact: title aligned according to platform conventions, single line, ellipsis;
- desktop: left-aligned title with optional breadcrumb under/next to it when useful.

Right area:

- maximum two visible high-priority icon actions on Compact;
- overflow menu for lower-priority actions;
- desktop may show labeled buttons for high-frequency actions.

## Deep links

Supported conceptual route format: `ikaros://app/<subsystem>/<resource-id>`.

Deep-link processing order:

1. validate route shape;
2. verify authentication/session;
3. if login is required, remember the pending link and route to Login;
4. after successful login, continue to the target;
5. load target data;
6. if not found, show a route-level not-found state with Back and Home actions.

Subject deep links open Subject Detail. Episode deep links open Episode Browser focused on the requested episode. No toast should be the only feedback for navigation.

## Global keyboard shortcuts

Desktop only unless a hardware keyboard is present:

| Shortcut | Action |
| --- | --- |
| `Ctrl/Cmd + K` | open Global Search |
| `Alt + Left` | back |
| `Alt + Right` | forward when route history supports it |
| `Ctrl/Cmd + 1` | Collections |
| `Ctrl/Cmd + 2` | Subjects |
| `Ctrl/Cmd + 3` | Music |
| `Ctrl/Cmd + 4` | Me |
| `Esc` | close top-most transient surface |

Shortcuts must be disabled while a text field consumes the same key combination, except `Esc`.

## Global connection state

If the server is temporarily unreachable while cached content exists:

- show a non-blocking `Offline`/`Disconnected` banner at the top of the content region;
- keep cached content interactive where possible;
- disable write actions that cannot be queued safely;
- expose Retry;
- automatically remove the banner after a successful request.

Expired authentication is different from network failure: preserve the current route, open Login, and restore the route after successful authentication.

## Route transitions

- root destination switch: no full-screen push animation; use immediate/fade content swap;
- list -> detail: platform-appropriate forward transition;
- modal settings: dialog on desktop, bottom sheet or full-screen sheet on Compact depending on complexity;
- player/reader: immersive transition; restore prior orientation/window mode on exit.

## Desktop window behavior

- Minimum supported working window width: 480dp logical equivalent. Below that, the UI still uses Compact rules instead of overflowing.
- Persist last normal window size and position where the platform allows it.
- PiP/always-on-top is a player feature, not a shell feature.
- Resize must not discard page state or refetch data solely because a breakpoint changed.

## Accessibility

Navigation items include semantic labels independent of icons. Selected state is announced. Keyboard focus is visible on desktop. The nav pane follows logical reading order before the content region but provides a skip-to-content mechanism where supported.
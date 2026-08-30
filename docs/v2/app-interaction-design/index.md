---
title: App Interaction Design
description: Responsive page-layout and interaction specification for the Ikaros client application.
---

# Ikaros App Interaction Design

This directory is the normative v2 interaction specification for the Ikaros client application. It replaces prototype-first handoff with Markdown-first product specifications: every screen, visible field, component, state, and interaction must be described here before implementation.

The target client stack is Flutter. The specification is platform-neutral at the product level, but implementation notes intentionally map layouts to Flutter concepts such as `Scaffold`, `NavigationBar`, `NavigationRail`, `Drawer`, `SliverGrid`, `LayoutBuilder`, dialogs, bottom sheets, focus, shortcuts, and adaptive breakpoints.

## Design goals

- One interaction model across Android, iOS, Windows, Linux, and future desktop targets.
- Responsive layouts driven by available width instead of device-name checks.
- Fast access to Subjects, Collections, Music, History, Search, playback, reading, and account settings.
- Contextual media actions: players and readers are entered from content instead of becoming noisy top-level destinations.
- Explicit loading, empty, error, offline, disabled, and permission states for every data-driven page.
- Touch, mouse, keyboard, focus, hover, and back-navigation behavior defined together.
- Desktop navigation grouped by subsystem. All subsystem groups are collapsed by default.

## Responsive classes

| Class | Logical width | Primary navigation | Content behavior |
| --- | ---: | --- | --- |
| Compact | `< 600dp` | bottom navigation + grouped drawer | single-column detail flows; adaptive card grids |
| Medium | `600–1023dp` | navigation rail + optional grouped drawer | two-column details when space allows |
| Expanded | `1024–1439dp` | persistent grouped side navigation | master/detail and multi-column layouts |
| Wide | `>= 1440dp` | persistent grouped side navigation | centered content with max widths; optional secondary panes |

Breakpoints are layout rules, not platform rules. A narrow desktop window must use Compact or Medium behavior; a large tablet may use Expanded behavior.

## Information architecture

### Primary destinations

Compact mode keeps four high-frequency destinations in the bottom bar:

1. **Collections** — the user's curated subject collection.
2. **Subjects** — browse and filter the complete subject library.
3. **Music** — audio library and current playback entry.
4. **Me** — profile, history, settings, version, and update entry points.

A menu button in the top app bar opens the grouped navigation drawer for secondary destinations.

### Grouped navigation

Desktop/Expanded navigation and the Compact drawer use the same groups. Each group starts collapsed and can be independently expanded. The expanded/collapsed state is remembered for the current app session; the next fresh app launch starts collapsed again.

| Group | Destinations |
| --- | --- |
| Library | Subjects, Global Search |
| Collections | Subject Collections, Watch/Read History |
| Media | Music Library, Now Playing (only shown when a queue exists) |
| Account | Profile & Settings, Update & About |

Players and readers are contextual routes and do not appear as permanent menu destinations.

## Directory and page map

### Foundation

- [App shell and navigation](./foundation/app-shell-and-navigation.md)
- [Responsive layout and common states](./foundation/responsive-layout-and-states.md)

### Authentication

- [Login and server connection](./authentication/login-and-server-connection.md)

### Subjects

- [Subject catalog and global search](./subjects/subject-catalog-and-search.md)
- [Subject detail](./subjects/subject-detail.md)
- [Episode browser and episode resources](./subjects/episode-browser.md)

### Collections

- [Collections and history](./collections/collections-and-history.md)

### Media

- [Video player](./media/video-player.md)
- [Music library and audio now playing](./media/music-and-audio.md)

### Readers

- [Comic reader](./readers/comic-reader.md)
- [Novel reader](./readers/novel-reader.md)

### Account

- [Profile, settings, update and about](./account/profile-settings-update.md)

## Page specification contract

Every page document must define, where applicable:

1. entry route and exit behavior;
2. app-bar content from left to right;
3. body regions from top to bottom and left to right;
4. exact displayed fields and fallback values;
5. component type and visual state;
6. tap/click, long-press/right-click, hover, focus, keyboard, swipe, drag, and scroll behavior;
7. loading, empty, partial, error, offline, permission, and disabled states;
8. responsive transformation rules;
9. data refresh and optimistic-update behavior;
10. destructive-action confirmation and undo policy;
11. accessibility labels and minimum interactive target size.

## Global interaction rules

- Minimum interactive target: `48 x 48dp` on touch layouts; desktop pointer targets may be visually smaller but keep a minimum 32dp hit region.
- Back behavior: close transient UI first (menu, dialog, sheet, player controls), then pop the current route, then ask before exiting the app when at the root on platforms where this is relevant.
- Pull-to-refresh is available only where refresh has a clear server meaning. Desktop equivalents use a visible refresh action and `Ctrl/Cmd+R` only when it does not conflict with the host environment.
- Infinite lists show an inline loading row; they never replace already loaded content with a full-page spinner.
- Text is selectable on desktop for metadata-heavy pages unless selection would interfere with a primary gesture.
- Destructive actions use confirmation dialogs unless the action is safely reversible with a visible Undo affordance.
- NSFW content never relies on color alone: show a text badge and obey the user's hide/blur preference.
- All timestamps should use the user's locale and timezone; APIs may remain UTC internally.

## Flutter implementation direction

Use `LayoutBuilder`/`MediaQuery.sizeOf(context)` for width decisions, `NavigationBar` for Compact primary navigation, `NavigationRail` or a custom persistent navigation pane for Medium, and a persistent grouped sidebar for Expanded/Wide. Prefer `CustomScrollView` + slivers for long adaptive pages. Prefer `SliverGridDelegateWithMaxCrossAxisExtent` over fixed column counts so resize behavior remains smooth.

This document describes intended product behavior. Existing implementation details may be reused, but when existing behavior conflicts with this specification, this v2 specification is the target behavior.
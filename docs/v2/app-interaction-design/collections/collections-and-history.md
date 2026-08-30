---
title: Collections and History
---

# Collections and History

## Subject Collections page

Collections is a root destination.

### App bar

Title `Collections`.

Compact right actions: status filter, search in collections (if collection size justifies it), overflow.

Desktop toolbar: status segmented/dropdown control, search, sort, refresh.

### Collection status filter

Statuses:

- All;
- Wish;
- Doing/In progress;
- Done;
- Shelved;
- Discarded.

Default is `Doing` unless the user explicitly changed it in the current app session. The selected status is visible in the page header/filter chip.

Changing status resets pagination and updates the URL/route state on desktop where route state is supported.

### Collection grid card

Contains:

- subject poster;
- NSFW badge when applicable;
- collection-status badge only when viewing `All`;
- title, max 2 lines;
- optional progress line (`7/12`, `Ch. 14`, etc.);
- optional last-activity time on wider cards.

Tap/click opens Subject Detail.

Long-press/right-click actions:

- Continue watching/reading when possible;
- Change collection status;
- Remove from collection;
- View cover;
- Open subject.

`Remove from collection` may use Undo snackbar rather than confirmation if the removal API is reversible/re-creatable with the previous status. Otherwise confirm.

### Empty states

- Doing empty: `Nothing in progress.` + `Browse subjects`.
- Other status empty: status-specific message + `Browse subjects`.
- Filtered search empty: `No collected subjects match.` + clear search.

### Pagination and refresh

Same adaptive-grid and pagination rules as Subject Catalog. Pull-to-refresh is available in Compact. Refresh does not reset selected collection status.

## History page

History is reachable from Account/Me and the Collections navigation group.

### Purpose

Show playback and reading progress across subjects and allow rapid resume.

### Header controls

- title `History`;
- content-type filter: All, Video, Comic, Novel, Audio when data supports it;
- sort: Recently played/read (default), Subject, Progress;
- optional search field on desktop / search action on Compact;
- overflow: Clear history.

`Clear history` is destructive and requires a confirmation describing that collection status is not removed.

### History item

Each item contains:

1. subject poster/thumbnail;
2. subject title;
3. episode/chapter/track title;
4. progress bar and readable value;
5. last activity time;
6. state `Finished` where applicable;
7. primary `Resume` action;
8. overflow menu.

Compact layout is a horizontal card/list row. Expanded mode may use a denser table-like list with columns for title, episode/chapter, progress, last played, and actions.

### Resume

Resume launches the correct destination:

- video -> Video Player at saved position;
- comic -> Comic Reader at saved page/chapter;
- novel -> Novel Reader at saved chapter/scroll position;
- audio -> Audio Now Playing with queue context if possible.

If the original resource is no longer available, open Episode Browser/Subject Detail and explain `The previous resource is unavailable. Choose another resource.`

### Item actions

- Resume;
- Start from beginning;
- Mark finished/unmark finished where supported;
- Remove history entry;
- Open subject.

Removing one history entry can use Undo.

## Privacy

History is user-specific. Switching server or account must never show another account's cached history without revalidation. Local cached history keys include server identity + user identity.
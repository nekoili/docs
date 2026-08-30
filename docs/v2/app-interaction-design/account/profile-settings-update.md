---
title: Profile, Settings, Update and About
---

# Profile, Settings, Update and About

## Me / Profile root

Me is a root destination and acts as the account/settings hub.

### Profile header

Compact app-bar/header area contains:

- avatar, 56–64dp;
- primary name: nickname when non-empty, otherwise username;
- secondary `@username` when nickname is used;
- introduction/bio, max 2 lines in header;
- overflow menu.

Desktop may place the profile header as a card at the top of a centered settings pane.

Avatar failure falls back to initials/default Ikaros avatar.

### Quick actions

Grid/list of quick entries:

- History;
- Global Search shortcut if desired;
- Update & About;
- optional server/account management in future.

Compact uses 3–4 columns depending on width. Desktop uses labeled list/card actions rather than excessively wide icon grids.

## Settings sections

Settings are grouped with section headings. Do not render a single unstructured list.

### Content & Safety

**Hide/blur NSFW content**

Recommended control is a three-state selection rather than a boolean:

- Show;
- Blur covers;
- Hide.

A separate `Block NSFW detail pages` switch may be used if product policy needs stricter entry blocking.

Changes apply immediately to catalog/collection views and persist locally per server/account when appropriate.

### Network

**HTTP proxy URL**

- text field;
- placeholder/example `http://127.0.0.1:7890`;
- `Test` action;
- `Save` explicit on Compact sheet or save-on-submit with visible feedback on desktop;
- empty value disables proxy.

Validate syntax before saving. Never accept malformed host/port silently. Explain whether the proxy applies to server traffic, update traffic, or both; do not leave the scope ambiguous.

### Playback

Recommended settings surfaced as the player matures:

- auto resume;
- default subtitle preference;
- danmaku enabled by default;
- danmaku opacity/size defaults;
- default playback speed persistence;
- fullscreen/orientation preference;
- completion threshold if user-configurable.

Player-specific transient settings remain inside the player; global defaults live here.

### Reader

- default comic reading mode;
- novel theme/font size defaults;
- keep screen awake.

### Appearance

- System/Light/Dark theme;
- density setting on desktop if implemented;
- language/locale when localization becomes available.

## Version information

Display separate cards/rows:

| Field | Display |
| --- | --- |
| App version | semantic version, e.g. `v1.2.3` |
| Server version | version reported by connected Ikaros server |
| Server URL | sanitized URL; never display credentials/token |
| Platform | OS + architecture in diagnostic details, not necessarily primary UI |

Version loading is independent. A server-version failure must not hide the app version.

## Update & About page

### Header

Title `Update & About` with Back.

### Update card

Fields:

- current app version;
- update channel if channels exist;
- last checked time;
- `Check for updates` button.

On check:

1. button shows progress;
2. fetch latest compatible release;
3. if current: show `You're up to date.`;
4. if newer: show version, release notes excerpt, package size if known, and `Download update`;
5. unsupported platform: explain update must be installed manually and provide release-page action where appropriate.

### Download state

While downloading:

- show determinate progress bar/ring and percentage;
- show transferred/total bytes when known;
- allow Cancel if underlying downloader supports safe cancellation;
- do not block navigation unless the platform requires it.

When complete, show `Install update` on platforms with supported installation flow (for example Android/Windows implementation). Installation permission errors show actionable guidance.

### Release notes

Render sanitized Markdown/plain text. Collapsed preview with `View full release notes` if long.

### About section

- Ikaros App name/logo;
- short product description;
- license name;
- project/repository/docs links;
- third-party licenses action;
- diagnostics action.

## Diagnostics

`Copy diagnostics` copies non-secret information only:

- app version;
- server version;
- platform/architecture;
- Flutter/runtime version if useful;
- media backend version;
- server base URL may be redacted to scheme + host if privacy requires it.

Never copy token, password, cookies, or authorization headers.

## Overflow menu on Me

Actions:

- Check for updates;
- Logout.

Logout confirmation:

Title `Sign out?`

Body explains that local preferences remain but authentication is removed. Buttons: Cancel, Sign out.

After sign-out, clear token/session, stop or detach authenticated media streams as necessary, clear user-specific in-memory data, and return to Login.

## Settings interaction rules

- toggles save immediately and show a short Saved snackbar only when useful;
- text settings validate before save;
- settings with expensive side effects show an Apply action;
- failed save reverts optimistic UI or clearly marks unsaved state;
- desktop keyboard Tab order follows visual order;
- all switches have labels that can be clicked, not only tiny switch thumbs.
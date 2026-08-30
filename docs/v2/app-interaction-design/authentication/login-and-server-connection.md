---
title: Login and Server Connection
---

# Login and Server Connection

## Entry conditions

Login is shown when no valid local session exists, authentication expires, or the user explicitly logs out. If Login interrupts a protected route, the app stores that route and returns to it after successful authentication.

## Layout

### Compact

Single scrollable form centered horizontally with 16–24dp horizontal padding. The Ikaros mark and `Sign in to Ikaros` heading appear above the form. The primary action remains visible without forcing users to dismiss the keyboard on common phone heights.

### Medium/Expanded

Center a 420–520dp form card. On Expanded/Wide, an optional left visual/brand panel may use up to 45% of width, but it must not contain required information.

## Form fields

Order from top to bottom:

| Field | Component | Required | Rules |
| --- | --- | --- | --- |
| Server URL | URL text field | Yes | example `http://192.168.1.2:9999`; trim whitespace and trailing `/` |
| Username | text field | Yes | trim leading/trailing whitespace |
| Password | password field | Yes | visibility toggle; never trim internal spaces |
| Two-factor code | 6-digit numeric/OTP field | Conditional | only visible after server reports TOTP required |

Below Server URL, provide a compact `Test connection` text button. Testing verifies that the endpoint is reachable and identifies the Ikaros server/version when possible; it does not authenticate.

## Server URL interaction

On focus loss or Test connection:

1. normalize trailing slash;
2. validate URL syntax and scheme;
3. show inline syntax error before network request;
4. request a lightweight server endpoint;
5. show one of `Connected`, `Server unreachable`, `TLS/certificate problem`, or `Not an Ikaros server`.

Never silently change `http` to `https` or vice versa.

A history menu may show previously used server URLs. Selecting one fills the URL only; credentials remain separate per server.

## Primary sign-in button

Label: `Sign in`.

On activation:

1. validate visible fields;
2. disable the button and show in-button progress;
3. authenticate with URL + username + password;
4. if TOTP is required, keep URL/username populated, keep password only in memory for the current attempt, reveal the OTP field, focus it, and change the primary label to `Verify`;
5. on success, securely store the session/token and navigate to the pending protected route or Collections root;
6. on failure, re-enable input and show a persistent inline error summary.

Pressing Enter in Password signs in when TOTP is not visible. Pressing Enter in the OTP field verifies when six digits are present.

## Two-factor state

Do not expose a manual `Enable two-factor` toggle on the login form. Two-factor requirement is server-driven.

The OTP area contains:

- title `Two-factor authentication`;
- explanatory text `Enter the 6-digit code from your authenticator app.`;
- OTP input;
- `Back to password` secondary action that clears the temporary token and returns to the password stage.

Invalid OTP keeps the field visible and selected for easy replacement.

## Errors

| Failure | UI behavior |
| --- | --- |
| invalid URL syntax | inline under Server URL; no request |
| unreachable server | inline server-status banner with Retry |
| 401 invalid credentials | form-level error `Username or password is incorrect.` |
| TOTP invalid/expired | error under OTP field |
| server version unsupported | warning panel with detected version and supported range |
| unknown server error | generic message plus optional expandable technical details on desktop |

Raw exception text is never the default user-facing error.

## Password behavior

- eye icon toggles visible/hidden;
- visibility state resets to hidden when page is recreated;
- clipboard paste is allowed;
- password is not written to logs;
- the app must not prefill the password into an unrelated server URL.

## Logout re-entry

After explicit logout, clear authentication token/session. Preserve non-sensitive local preferences such as theme, proxy settings, and layout density. Return to Login with the last server URL prefilled if the user has not requested server removal.

## Accessibility

Each field has a visible label and semantic hint. Error text is announced. Sign-in progress announces a busy state. OTP boxes must behave as one logical input for screen readers even if visually rendered as six cells.
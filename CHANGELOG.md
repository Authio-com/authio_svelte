# Changelog

All notable changes to `@useauthio/svelte` are documented here. This
project adheres to [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] — 2027-01-01

### Breaking
- `verifySessionCookie` requires `projectId`. Without it, the call throws, and the error names the option. Before, it accepted tokens from any Authio project with only a warning. To opt out on purpose, pass `allowAnyProject: true`.

## [0.2.3] — 2026-12-27

### Fixed
- `verifySessionCookie` rejected every token with the default settings: it
  looked for the signing keys at `https://api.authio.com`, which did not
  serve them. The default is now `https://identity.authio.com`, and the old
  address means the same thing.

### Added
- `verifySessionCookie` takes `projectId`, and then refuses tokens issued for
  any other project.
- Requests send the library version, so Authio can show which version an app
  runs.

### Changed
- `@useauthio/node` 0.2 → 0.7. Needs Node 20 or newer.

## [0.2.2] — 2026-06-13

### Fixed
- **Magic-link sign-in now matches auth-core.** `signIn` was wrong on all
  four wire details: it posted to `/v1/auth/magic-link/start` (now `/send`),
  with body `{ email, redirect_url }` (now `{ destination, redirect_uri }`),
  and authenticated with the `x-publishable-key` header (now
  `X-Authio-Project`). Real sends were rejected; they now succeed.

### Changed
- **`signIn` options aligned with `@useauthio/react` / `@useauthio/vue`.**
  `publishableKey` → `projectId` and `redirectUrl` → `redirectUri`. The
  default `apiUrl` is now the canonical identity origin
  (`https://identity.authio.com`) instead of the management-API host.

## [0.2.1] — 2026-06-13

### Fixed
- **Package is now installable from npm.** `0.2.0` declared its
  `@useauthio/node` dependency as `file:./vendor/authio-node` (and did
  not ship the vendor directory in the tarball), so
  `npm install @useauthio/svelte` failed for every external user. The
  dependency now points at the published `@useauthio/node` (`^0.2.0`).
- Server-side `AuthioServerSession` now carries the `flags` array that
  `@useauthio/node@0.2.0`'s `Session` requires (surfaced from the token's
  `flags` claim), keeping the type build green against the real package.

## [0.2.0] — 2026-06-12

### Changed
- **Renamed npm package `@authio/svelte` → `@useauthio/svelte`.** The
  original `@authio` scope could not be claimed on npm, so every Authio
  SDK now publishes under the organization scope `@useauthio`. Install
  with `npm install @useauthio/svelte` and update imports accordingly.
  The old `@authio/svelte` name is retired; releases below this entry were
  published (or prepared) under the old name and are kept for history.


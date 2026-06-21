# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Turbopack, default in Next 16) on :3000
npm run build    # production build
npm run start    # run the production build
npm run lint     # eslint (flat config: eslint-config-next core-web-vitals + typescript)
npx tsc --noEmit # type-check only, no test runner is configured in this repo
```

There is no test suite configured (no Jest/Vitest/Playwright dependency). Don't assume one exists when asked to "run the tests" — check with the user first.

## Architecture

Next.js 16 App Router + React 19 + TypeScript, styled with Tailwind CSS v4's CSS-first `@theme` config (no `tailwind.config.*` file — all tokens live in `app/globals.css`). Path alias `@/*` resolves to the repo root (`tsconfig.json`).

### Design system is the source of truth

`docs/design/` is canonical and should be checked before adding or changing UI:
- `docs/design/style-guide.md` — brand thesis, color/type/spacing rules, voice/accessibility rules.
- `docs/design/tokens.css` — the token reference; its `@theme inline` block and `.ticket`/`.perf-divider` utilities are mirrored verbatim in `app/globals.css`, which is what's actually live.
- `docs/design/components.md` — component specs/anatomy for Button, CategoryBadge, MenuTicket, etc. that the real components in `components/` implement.

The signature visual pattern is **the ticket motif**: a `.ticket` class (perforated top edge via a radial-gradient pseudo-element) and `.perf-divider` (dashed "tear here" rule), both defined in `app/globals.css`. Cards, event listings, and the reservation confirmation all reuse this rather than ad hoc card styles.

Fonts are wired through `next/font/google` in `app/layout.tsx` (Fraunces → display, Inter → sans, IBM Plex Mono → mono-ticket/receipt text) using CSS variable names (`--font-fraunces`, `--font-inter`, `--font-plex-mono`) that must match exactly what `app/globals.css`'s `@theme inline` block references — changing one requires changing the other.

### Menu data flows from a CSV, not hardcoded TS

`docs/design/menu-items.csv` (columns: `category,name,description,price,badge,image`) is the single source of truth for menu content, including each item's photo path. `lib/csv.ts` is a small hand-rolled, quoted-field-aware parser (no parsing dependency — the file is small and fixed-schema). `lib/menu.ts` reads it via `fs.readFileSync` at request time (server-only, never `"use client"`) and exposes `getMenuItems()`, `getPopularItems()`, `groupByCategory()`, plus `CATEGORY_TONES` mapping each CSV category to a design-system color tone (olive/teal/rose/terracotta). Note: Sandwiches reuses the style guide's otherwise-unused terracotta "tea" slot since the CSV's four categories don't line up 1:1 with the original four tones in `components.md`.

`lib/events.ts` is static, hand-authored data (two recurring weekly fixtures) — there's no CMS or events page, intentionally (see below).

### Only three pages, by design

`/` (Home), `/about`, `/menu` — that's it. There is deliberately no dedicated Events or Contact page: event info lives only in Home's "Happening at Brew & Go" section, and address/hours/phone live only in the shared `Footer`. Don't add an Events/Contact page without confirming scope first.

### Reservation flow

`ReserveTableButton.tsx` (native `<dialog>`, opened via `showModal()`) + `app/actions.ts`'s `requestReservation` Server Action, wired together with React 19's `useActionState`. It validates and returns a confirmation state but **does not persist or email anything** — that's intentional (front-end-only for now), and the Server Action's return shape (`{ status, message, fieldErrors, submitted }`) is the deliberate seam for wiring up real persistence later without touching the client component.

Gotcha hit during development: a `"use server"` file may only export async functions. Don't add a second, non-function export (e.g. a constant initial state) to `app/actions.ts` — define such constants in the client component that uses them instead.

### Images

Stock photos live under `public/images/{hero,about,menu}/` and are referenced by local path via `next/image` — never remote-hotlinked, so `next.config.ts` needs no `images.remotePatterns`. Menu photos are shared across visually-near-identical items on purpose (e.g. macchiato and cortado point at the same file) rather than forced into 1:1 uniqueness.

Gotcha: Next 16 raised `images.minimumCacheTTL`'s default way up (hours, not seconds). If you swap a file in `public/images/` during `next dev` and the page keeps showing the old version, clear `.next/dev/cache/images` — the optimizer cache doesn't bust just because the underlying file changed.

### A CSS specificity trap to avoid repeating

`components/Button.tsx`'s base classes hardcode `inline-flex`. If you ever need a button conditionally hidden (e.g. `hidden md:inline-flex`), passing those classes straight into `Button`'s `className` puts two same-specificity `display` utilities on one element, and Tailwind's compiled rule order (not the HTML class order) decides the winner — `hidden` can silently lose. Apply responsive visibility on a wrapping element instead (see `NavBar.tsx`'s desktop reserve button for the pattern).

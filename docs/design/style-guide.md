# Brew & Go — Style Guide

## 1. Brand thesis

Brew & Go is the order-ahead coffee counter for people moving between places: commuters, students between classes, the 8:47 train. The product's one job on any screen is to make a drink feel **already in your hand** — fast to choose, fast to confirm, fast to walk away with.

The reference mood board (`references/1.png.png`) is a dessert-shake template: cream backdrop, espresso-brown ink, terracotta accent, pill buttons, circular category badges, a hand-drawn squiggle. That palette family is genuinely right for a coffee brand and we keep it — but borrowed wholesale it reads as generic "warm cream + serif + terracotta," one of the most common AI-default looks right now. We earn the same warmth honestly by grounding every decorative choice in the actual mechanics of a coffee counter rather than in decoration for its own sake:

- The squiggle becomes **steam**, rising off a cup icon, not an abstract doodle.
- The badge becomes a **stamped to-go lid medallion**.
- Card edges borrow the **die-cut perforation of a paper order ticket** — see [§6 Signature element](#6-signature-element-the-ticket-system).
- Prices and order codes are set in a **monospace receipt face**, because that's literally how a register prints them.

If a choice doesn't trace back to something that happens at a real coffee counter, cut it.

## 2. Color

Five families, each with a job. Don't mix jobs: terracotta is the only color allowed on a primary action; olive/teal/rose exist for category identity only.

| Token | Hex | Role |
|---|---|---|
| `cream-50` | `#FFFBF5` | Foam white — cards, input fills, badge interiors |
| `cream-100` | `#FBF1E4` | Raised surface on cream-200 |
| `cream-200` | `#F5E6D5` | App background |
| `cream-300` | `#EAD5BC` | Dividers, disabled fills |
| `cream-400` | `#D9BB99` | Borders on cream surfaces |
| `espresso-100` | `#E7D9CC` | Tint backgrounds for dark-on-light emphasis |
| `espresso-300` | `#9C7459` | Placeholder text, muted icons |
| `espresso-500` | `#6B4530` | Secondary text |
| `espresso-700` | `#4A2E1F` | Headings on light, body emphasis |
| `espresso-900` | `#2B1A12` | Primary ink — body text, nav, dark surfaces |
| `terracotta-100` | `#F6DCC9` | Hover tint behind links, highlight chips |
| `terracotta-400` | `#E08259` | Illustration accents, light decoration |
| `terracotta-600` | `#C85A30` | **Primary action color** — buttons, links, focus ring |
| `terracotta-700` | `#A8441F` | Primary hover/active |
| `olive-100` | `#EDE7C9` | Coffee category badge fill |
| `olive-600` | `#7C7233` | Coffee category badge ink/ring |
| `teal-100` | `#D7E9E3` | Cold brew category badge fill |
| `teal-600` | `#2F6E5E` | Cold brew category badge ink/ring |
| `rose-100` | `#F5DAE1` | Bakery category badge fill |
| `rose-600` | `#C2536B` | Bakery category badge ink/ring |

**Usage rules**

- Body copy on cream backgrounds is always `espresso-900` or `espresso-700`, never pure black.
- `terracotta-600` is reserved for things you can click or tap that move the order forward (Order ahead, Add to bag, Confirm). If it's not actionable, it shouldn't be terracotta.
- Category colors (olive/teal/rose) only ever appear inside badges, tags, and their related accent strokes — never as a page background or a button fill.
- Contrast floor: `espresso-900` on `cream-200` is ~13:1. Any new text/background pairing must clear 4.5:1 (body) or 3:1 (display ≥ 24px).

## 3. Type

Three roles, three families — picked so headline, body, and "register tape" never get confused for one another.

| Role | Family | Why |
|---|---|---|
| Display | **Fraunces** (variable, soft optical sizing) | A warm ink-trap serif instead of the expected bold rounded sans. It carries the same handmade-cafe-sign warmth without converging on the generic template look. Use weights 600 (headings) and 900 (hero only). |
| Body / UI | **Inter** | Neutral, highly legible workhorse for paragraphs, nav, buttons, form labels. Weights 400/500/600. |
| Receipt / data | **IBM Plex Mono** | Used exclusively for prices, order numbers, timestamps, and eyebrow labels — anywhere the UI is quoting "what the register would print." Weight 500, uppercase + tracked for labels. |

### Scale

| Token | Size / line-height | Face | Use |
|---|---|---|---|
| `display-xl` | 4.5rem / 1.05 | Fraunces 900 | Hero headline only |
| `display-lg` | 3rem / 1.1 | Fraunces 600 | Section headers |
| `display-md` | 2.25rem / 1.15 | Fraunces 600 | Sub-section headers, promo banners |
| `heading-sm` | 1.5rem / 1.3 | Fraunces 600 | Card titles |
| `body-lg` | 1.125rem / 1.6 | Inter 400 | Intro paragraphs |
| `body-md` | 1rem / 1.6 | Inter 400 | Default body |
| `body-sm` | 0.875rem / 1.5 | Inter 400 | Captions, meta |
| `mono-price` | 1rem / 1 | Plex Mono 500 | Ticket/receipt prices |
| `mono-label` | 0.75rem / 1.2 | Plex Mono 500, uppercase, `0.08em` tracking | Eyebrows, order codes, category captions |

Never set Fraunces below 1.25rem — it loses its character at small sizes; drop to Inter instead.

## 4. Layout & spacing

- Base unit is Tailwind's default 4px scale. Section rhythm is generous and consistent: `py-24` desktop / `py-12` mobile between major sections, `gap-6` inside card grids.
- Content max-width `max-w-6xl`, with hero copy capped at `max-w-md` so display type never runs into uncomfortable line lengths.
- Hero is a two-column split (copy + CTA left, illustration + category rail right) collapsing to a single stacked column under `md`. The category rail is a real navigation aid (jumps to menu sections), not decoration — keep it functional at every breakpoint, collapsing to a horizontal scroller on mobile rather than disappearing.

```
Desktop hero
+--------------------------------------------------------------+
| [cup] Brew & Go      Menu  Locations  Rewards     [Order now]|
+--------------------------------------------------------------+
|  Your coffee,                          ·steam·      (●)      |
|  stamped & gone.            [illustrated cup]      COFFEE    |
|                                                      (●)      |
|  Order ahead, skip the                            COLD BREW  |
|  line, walk out sipping.                            (●)      |
|                                                      TEA      |
|  [ Order ahead -> ]                                 (●)      |
|  ┄┄┄┄┄┄┄┄┄┄┄ (ticket perforation under CTA)        BAKERY    |
+--------------------------------------------------------------+
| ┌╌╌╌╌╌╌╌┐   ┌╌╌╌╌╌╌╌┐   ┌╌╌╌╌╌╌╌┐   (ticket cards)           |
| ┊ photo ┊   ┊ photo ┊   ┊ photo ┊                              |
| ┊ Name   ┊  ┊ Name   ┊  ┊ Name   ┊                             |
| ┊  $4.50┊   ┊  $5.00┊   ┊  $3.75┊  (mono price, right-aligned)|
| └╌╌╌╌╌╌╌┘   └╌╌╌╌╌╌╌┘   └╌╌╌╌╌╌╌┘                              |
+--------------------------------------------------------------+

Mobile (< md)
+----------------------+
| [cup] Brew & Go  [≡] |
+----------------------+
| Your coffee,         |
| stamped & gone.      |
| [illustration]       |
| [ Order ahead -> ]   |
| ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄ |
| (●)(●)(●)(●) ←scroll→|
+----------------------+
| ┌╌╌╌╌╌╌╌┐            |
| ┊ ticket ┊            |
| └╌╌╌╌╌╌╌┘  (stacked)  |
+----------------------+
```

## 5. Elevation & shape

- **Radius**: `radius-sm` 0.5rem (inputs, small tags) · `radius-md` 1rem (cards, panels) · `radius-pill` 999px (buttons, search field, badges-as-pills) · `radius-stamp` 50% (circular medallions).
- **Shadow**: warm-tinted, never pure black, so elevation reads as "lifted off the counter" rather than generic UI drop-shadow.
  - `shadow-soft` resting cards: `0 4px 16px rgba(43,26,18,0.08)`
  - `shadow-lift` hover/active elevation: `0 8px 24px rgba(43,26,18,0.14)`
  - `shadow-stamp` badges/medallions (embossed, not floating): `0 2px 0 rgba(43,26,18,0.18)` as an offset solid, not a blur

## 6. Signature element: the ticket system

The one thing this UI should be remembered for: **every transactional surface looks like the paper ticket that changes hands at a coffee counter.**

- A scalloped/perforated top edge (CSS, not an image — see `tokens.css` `.ticket` class) on menu cards, the loyalty card, and order confirmations.
- A small circular "stamp" in the corner — reuses the `radius-stamp` medallion — that fills in with a checkmark once an item is in the bag, like a barista punching your order.
- Prices and order codes always right-aligned in `mono-price`, exactly the way a register line-item sits against its dotted leader.

This isn't a one-off card style — it's the organizing metaphor. New components should ask "what would this look like printed on the till" before reaching for a generic card/modal pattern.

## 7. Motion

- Durations: `fast` 150ms (hover/focus), `base` 250ms (entrances, expand/collapse), `slow` 400ms (page-level reveals).
- Easing: `ease-out` for anything entering, `ease-in-out` for anything reversible (toggles).
- Hover lift on ticket cards: `translateY(-4px)` + swap `shadow-soft` → `shadow-lift`.
- "Stamp" interaction: the corner medallion does a quick `scale(0.85) → scale(1)` punch on add-to-bag, evoking a physical stamp — the single piece of bespoke motion on the page. Everything else stays quiet.
- The hero's steam squiggle drifts with a slow, subtle `translateY`/opacity loop (ambient, ~4s, respects `prefers-reduced-motion` — disable entirely, don't just slow it down).

## 8. Voice

Plain, active, said the way a barista would say it across the counter.

- Buttons say the action, not a generic verb: **"Order ahead"**, not "Submit." **"Add to bag"**, not "Add." The confirmation toast then says **"Added to bag"** — same vocabulary, present tense to past tense, no new words introduced.
- No apologizing in errors. *"Card was declined — try another."* not *"Oops! Something went wrong with your payment."*
- Empty states are an invitation, not a shrug: *"Your bag is empty. Add something to drink on the way."*
- Sentence case everywhere (including buttons and nav). No exclamation points except in illustrated/marketing copy the brand explicitly chooses to be playful in (e.g. a promo banner) — never in UI chrome.

## 9. Accessibility floor

- All interactive elements have a visible focus ring: `outline: 2px solid terracotta-600` with `2px` offset, on every pill/button/input, including in dark contexts.
- Color is never the only signal: category badges pair color with an icon + text label (as in the reference), never color alone.
- Respect `prefers-reduced-motion`: disable the steam ambient loop and hover-lift transforms, keep instant state changes.
- Minimum tap target 44×44px for all pill buttons and stamp medallions on touch breakpoints.

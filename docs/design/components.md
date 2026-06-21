# Brew & Go — Component specs

Built on the tokens in `tokens.css`. Examples assume the Tailwind v4 setup
described there (fonts exposed as `font-display` / `font-sans` /
`font-mono-ticket`, colors as `cream-*` / `espresso-*` / `terracotta-*` /
category colors, radii as `rounded-sm|md|pill|stamp`, shadows as
`shadow-soft|lift|stamp`).

---

## 1. Button

Three variants. Pills only — Brew & Go has no square buttons.

| Variant | Use | Fill | Text |
|---|---|---|---|
| Primary | The one action that moves an order forward per screen | `terracotta-600`, hover `terracotta-700` | `cream-50` |
| Secondary | Supporting action (e.g. "View menu" next to "Order ahead") | transparent, `1.5px` border `espresso-900` | `espresso-900` |
| Ghost | Low-emphasis (nav links styled as buttons, "Skip") | transparent | `espresso-700`, underline on hover |

**States**: default / hover (darken fill or fill-in border, no movement) / active (`scale-[0.97]`, ~stamp-press feel) / focus-visible (2px `terracotta-600` ring, 2px offset) / disabled (`cream-300` fill, `espresso-300` text, no pointer events).

**Sizing**: min height 44px (`h-11`) for tap target, horizontal padding `px-6`, label in `body-md` Inter 500.

```tsx
function Button({
  variant = "primary",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex h-11 items-center justify-center gap-2 rounded-pill px-6 font-sans text-base font-medium " +
    "transition-transform duration-fast ease-out-brand active:scale-[0.97] " +
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-600 " +
    "disabled:pointer-events-none disabled:bg-cream-300 disabled:text-espresso-300";

  const variants = {
    primary: "bg-terracotta-600 text-cream-50 hover:bg-terracotta-700",
    secondary:
      "border-[1.5px] border-espresso-900 text-espresso-900 hover:bg-espresso-100",
    ghost: "text-espresso-700 hover:underline underline-offset-4",
  };

  return (
    <button className={`${base} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
}

// Usage — name the button by what it does, not a generic verb:
<Button>Order ahead</Button>
<Button variant="secondary">View menu</Button>
```

Pair the primary CTA with a `<hr className="perf-divider mt-3 w-24" />` beneath it where the hero composition calls for the "tear here" cue (see wireframe in style-guide.md §4) — optional, not required on every button.

---

## 2. Category badge (stamped medallion)

The circular, color-coded category markers from the reference, reframed as
embossed to-go-lid stamps. Used in the hero category rail and as section
anchors above the menu grid.

**Anatomy**: circular swatch (`size-14`, `rounded-stamp`) in the category's
`-100` tint, icon in the category's `-600` ink, `shadow-stamp` for an
embossed (not floating) look, label below in `mono-label`.

**Category → color map**: Coffee → olive · Cold brew → teal · Tea →
terracotta-400 tint · Bakery → rose. Color is always paired with an icon +
text label — never the only signal.

```tsx
function CategoryBadge({
  icon,
  label,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  tone: "olive" | "teal" | "rose" | "terracotta";
}) {
  const tones = {
    olive: "bg-olive-100 text-olive-600",
    teal: "bg-teal-100 text-teal-600",
    rose: "bg-rose-100 text-rose-600",
    terracotta: "bg-terracotta-100 text-terracotta-600",
  };

  return (
    <a href={`#${label.toLowerCase()}`} className="flex flex-col items-center gap-2">
      <span
        className={`flex size-14 items-center justify-center rounded-stamp shadow-stamp ${tones[tone]}`}
      >
        {icon}
      </span>
      <span className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-espresso-700">
        {label}
      </span>
    </a>
  );
}
```

**Add-to-bag stamp interaction**: when an item is added, the same medallion
shape appears on the ticket card's corner and punches in —
`scale(0.85) → scale(1)` over `duration-base`, filling from `cream-100` to
`terracotta-600` with a checkmark. This is the one bespoke motion moment
described in style-guide.md §7; don't reuse the punch animation elsewhere.

---

## 3. Ticket card (menu item)

The signature component. Perforated top edge via the `.ticket` utility
class from `tokens.css`, photo medallion, Fraunces title, mono price
right-aligned like a receipt line.

**Anatomy** (top → bottom): perforation edge → product photo (`rounded-t-md`
inset, ignoring the card's own top radius since the perforation owns it) →
padded body with name (`heading-sm`) and price row → optional category tag.

**States**: resting `shadow-soft`; hover/focus `translateY(-4px)` +
`shadow-lift` (handled by `.ticket:hover` already); pressed (add-to-bag)
triggers the stamp punch from §2.

```tsx
function MenuTicket({
  photo,
  name,
  price,
  category,
}: {
  photo: string;
  name: string;
  price: string;
  category: "olive" | "teal" | "rose" | "terracotta";
}) {
  return (
    <article className="ticket w-64 overflow-hidden p-5 pt-7">
      <img
        src={photo}
        alt={name}
        className="mb-4 aspect-square w-full rounded-md object-cover"
      />
      <h3 className="font-display text-[1.5rem] leading-tight text-espresso-900">
        {name}
      </h3>
      <div className="mt-2 flex items-baseline justify-between">
        <span className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-espresso-500">
          {category}
        </span>
        <span className="font-mono-ticket text-base font-medium text-espresso-900">
          {price}
        </span>
      </div>
      <button
        className="mt-4 h-11 w-full rounded-pill bg-terracotta-600 font-sans text-sm font-medium text-cream-50 transition-colors hover:bg-terracotta-700 active:scale-[0.97]"
        aria-label={`Add ${name} to bag`}
      >
        Add to bag
      </button>
    </article>
  );
}
```

Grid: `grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3`. Cards never
stretch to fill a row unevenly — keep a fixed `w-64` or let the grid track
size them equally, don't `flex-1` a single card.

---

## 4. Nav bar

Single row, cream background, **no heavy drop shadow** — a `1px`
`cream-400` bottom border is enough separation against the cream-200 page.

**Anatomy**: cup-icon wordmark (Fraunces 600) left · primary links center
(Inter 500, `espresso-700`, `espresso-900` + 2px underline on the active
route) · search field + primary CTA right.

```tsx
function NavBar() {
  return (
    <header className="flex h-20 w-full items-center justify-between border-b border-cream-400 bg-cream-200 px-8">
      <a href="/" className="font-display text-2xl font-semibold text-espresso-900">
        ☕ Brew & Go
      </a>
      <nav className="hidden gap-8 font-sans text-sm font-medium text-espresso-700 md:flex">
        <a href="/menu" className="hover:text-espresso-900">Menu</a>
        <a href="/locations" className="hover:text-espresso-900">Locations</a>
        <a href="/rewards" className="hover:text-espresso-900">Rewards</a>
      </nav>
      <div className="flex items-center gap-3">
        <SearchField className="hidden sm:flex" />
        <Button>Order ahead</Button>
      </div>
    </header>
  );
}
```

Below `md`, links collapse into a sheet/menu triggered by a 44px icon
button — don't hide the search field entirely, move it into the sheet too.

---

## 5. Search field

Pill input, `cream-50` fill so it pops slightly off the `cream-200` nav
background, icon-left.

```tsx
function SearchField({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-11 items-center gap-2 rounded-pill border border-cream-400 bg-cream-50 px-4 ${className}`}
    >
      <SearchIcon className="size-4 text-espresso-300" aria-hidden />
      <input
        type="search"
        placeholder="Search the menu"
        className="w-40 bg-transparent font-sans text-sm text-espresso-900 placeholder:text-espresso-300 focus:outline-none"
      />
    </div>
  );
}
```

Focus state: the **container**, not the bare input, gets the focus ring
(`focus-within:outline focus-within:outline-2 focus-within:outline-terracotta-600 focus-within:outline-offset-2`)
so the whole pill lights up.

---

## 6. Promo / hero banner

Full-bleed `cream-200` band. Headline is the only place `display-xl`
Fraunces 900 is used. Copy block capped `max-w-md`. CTA + perforation
divider per style-guide.md §4.

```tsx
function Hero() {
  return (
    <section className="grid items-center gap-12 px-8 py-16 md:grid-cols-2 md:py-24">
      <div className="max-w-md">
        <p className="font-mono-ticket text-xs uppercase tracking-[0.08em] text-terracotta-600">
          Order #001 — today
        </p>
        <h1 className="mt-3 font-display text-5xl font-black leading-[1.05] text-espresso-900 md:text-6xl">
          Your coffee, stamped &amp; gone.
        </h1>
        <p className="mt-4 font-sans text-lg leading-relaxed text-espresso-500">
          Order ahead, skip the line, walk out sipping.
        </p>
        <Button className="mt-8">Order ahead</Button>
        <hr className="perf-divider mt-3 w-24" />
      </div>
      <div className="flex items-center justify-center gap-10">
        <CupIllustration />
        <div className="flex flex-col gap-6">
          <CategoryBadge icon={<CoffeeIcon />} label="Coffee" tone="olive" />
          <CategoryBadge icon={<ColdBrewIcon />} label="Cold brew" tone="teal" />
          <CategoryBadge icon={<BakeryIcon />} label="Bakery" tone="rose" />
        </div>
      </div>
    </section>
  );
}
```

The `mono-label` "Order #001 — today" eyebrow is doing real work: it's the
receipt-style framing device that sets up the ticket metaphor before the
reader scrolls to the menu cards. Don't replace it with a generic
"Welcome to Brew & Go" eyebrow — it should always read like something a
register would print (an order number, a date, a station name).

---

## 7. Empty / error states

Voice rules from style-guide.md §8 apply directly to markup, not just copy:

```tsx
// Empty bag
<div className="flex flex-col items-center gap-3 py-16 text-center">
  <EmptyCupIcon className="size-12 text-espresso-300" aria-hidden />
  <p className="font-display text-xl text-espresso-900">Your bag is empty.</p>
  <p className="font-sans text-sm text-espresso-500">
    Add something to drink on the way.
  </p>
  <Button className="mt-2">Browse the menu</Button>
</div>

// Payment error — stated as fact, no apology
<p role="alert" className="font-sans text-sm text-terracotta-700">
  Card was declined — try another.
</p>
```

---

## 8. Responsive & motion checklist

- [ ] Every pill control measures ≥44px tall on touch breakpoints.
- [ ] `.ticket` hover lift and the stamp-punch animation both have a
      `prefers-reduced-motion` fallback (the CSS file already disables the
      `.ticket` transform; replicate `motion-reduce:` variants on any new
      bespoke animation).
- [ ] Category rail becomes a horizontal scroll row, not a hidden element,
      below `md`.
- [ ] Focus rings (`terracotta-600`, 2px, 2px offset) are visible on every
      interactive element — verify with keyboard-only navigation, not just
      mouse hover states.

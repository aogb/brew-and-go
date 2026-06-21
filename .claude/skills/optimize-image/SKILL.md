---
name: optimize-image
description: Download a stock photo from a URL (e.g. Pexels) and save it into public/images/ as a resized, compressed WebP file, so the app never hotlinks external images. Use whenever a task calls for adding or replacing a hero, about, or menu photo from an external source.
---

# Optimize and import a stock image

This project never hotlinks external images — every photo referenced from
the app must live under `public/images/` as a local file (`next.config.ts`
has no `images.remotePatterns`, by design). This skill downloads a source
image, resizes/crops it to the right intrinsic dimensions for where it's
used, converts it to WebP, and writes it to the correct path in one step.

## When to use this

Any time you're adding or replacing a photo for the hero section, the about
page banner/founders photo, or a menu item card, and the source is an
external URL (Pexels, Unsplash, etc).

Do not use this for SVGs, icons, or logos — those are not optimized this way
in this project.

## How to invoke

Run the helper script from the repo root:

```
node scripts/optimize-image.mjs --url <source-url> --out <path-under-public> --preset <preset-name>
```

`--url` accepts either a remote `http(s)://` URL (downloaded via `fetch`)
or a local file path relative to the repo root — useful for re-encoding an
already-downloaded image to WebP without re-fetching it.

`--out` is always a path relative to `public/` (don't include a `public/`
prefix), e.g. `images/menu/cold-brew.webp`. The script always writes
`.webp` regardless of the extension you pass — write `.webp` explicitly
anyway for clarity.

You must supply either `--preset <name>` or both `--width <n>` and
`--height <n>`. The script refuses to run with no bounds at all, to avoid
saving an oversized, unbounded file.

### Presets

| Preset | Width | Height | Quality | Fit | Use for |
|---|---|---|---|---|---|
| `hero` | 1920 | 800 | 82 | cover | `public/images/hero/hero.webp` |
| `about-banner` | 1920 | 512 | 82 | cover | `public/images/about/banner.webp` |
| `about-founder` | 720 | 900 | 85 | cover | `public/images/about/founders.webp` |
| `menu` | 800 | 800 | 80 | cover | `public/images/menu/{name}.webp` |

These match the intrinsic sizes the design calls for (~2x the rendered
size, for retina screens) — don't invent other dimensions for these three
spots without checking `docs/design/` first.

If a preset doesn't fit (e.g. a one-off image with unusual proportions),
pass explicit `--width`/`--height` instead, and optionally `--quality`
(1-100) and `--fit` (`cover`/`contain`/`inside`/`outside`/`fill`). If you
pass `--width`/`--height` together with `--preset`, the explicit values
override only the dimensions — quality/fit still come from the preset
unless you also pass `--quality`/`--fit`.

### Output path and naming

For menu items, the filename must be kebab-case and match the `image`
column convention already used in `docs/design/menu-items.csv` (e.g.
`/images/menu/cold-brew.jpg` → derive `cold-brew` from the drink name).
Check that CSV first: if an existing menu item already points at a photo
you're about to replace, reuse that exact filename (just with `.webp`)
rather than inventing a new one, so you don't have to also edit the CSV.
If you're adding art for a brand-new menu item, derive the kebab-case name
from the item's `name` column the same way the existing rows do (lowercase,
spaces to hyphens, no punctuation).

For hero/about images, the path is fixed: there's exactly one hero image
and one about banner/founders image in this app, so always use
`images/hero/hero.webp`, `images/about/banner.webp`, or
`images/about/founders.webp` respectively — don't create alternates.

## Examples

Hero image:
```
node scripts/optimize-image.mjs --url https://images.pexels.com/photos/302894/pexels-photo-302894.jpeg?auto=compress&cs=tinysrgb&w=1920 --out images/hero/hero.webp --preset hero
```

Menu item:
```
node scripts/optimize-image.mjs --url https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1200 --out images/menu/cold-brew.webp --preset menu
```

About founders portrait:
```
node scripts/optimize-image.mjs --url https://images.pexels.com/photos/3771089/pexels-photo-3771089.jpeg?auto=compress&cs=tinysrgb&w=1200 --out images/about/founders.webp --preset about-founder
```

One-off with explicit dimensions (no preset fits):
```
node scripts/optimize-image.mjs --url <url> --out images/menu/special-event.webp --width 1000 --height 600 --quality 80 --fit cover
```

## Important notes

- Pick a source URL/size that's at least as large as the target preset
  dimensions. The script will not upscale a smaller source — it scales
  down to fit the box without enlarging, which silently produces a
  smaller-than-expected (but never blurry) file if the source is too
  small. For Pexels, adjust the `w=` query param on the image URL to
  request a large enough source before downloading.
- After running, confirm the printed output path and dimensions look
  right, and that any new menu photo's path matches what's in
  `docs/design/menu-items.csv` (or update the CSV's `image` column to
  point at it, if this is a new row).
- Re-running the script with the same `--out` overwrites the existing
  file — that's expected behavior if you're swapping in a better photo.
- This script does not modify `docs/design/menu-items.csv` or any
  component code — it only produces the image file.

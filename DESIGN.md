# DESIGN

## 1. Reference teardown
Source: a product designer portfolio shot shared by Joe ("Robin", notebook style). Studied for system, not copied.

| Layer | What the reference does |
|---|---|
| Ground | Grey square grid outside, an off white ruled paper sheet in the middle |
| Name | Huge pixel display type inside a hand drawn orange box, "my name is" in marker above |
| Stickers | Small rounded labels in mint and cream, rotated a few degrees, marker arrows pointing at tags |
| Headline | Bold grotesk, two lines, centered, two small doodles inline |
| CTA | One black square button with a blue pixel icon, mono caps label |
| About | Handwritten paragraph between two taped polaroids |
| Skills | Zigzag edged tags in yellow, green, pink, blue, each with a square icon sticker |
| Work | Folder tabs ("PROJECT 01") on full width colored panels that overlap, taped screenshot on the right |
| Type | Pixel display, marker handwriting, mono caps labels, neutral grotesk body |
| Motion | None visible in a still. Room for one entrance and a stacking scroll |

Kept: the notebook world, pixel name, stickers, zigzag tags, folder stack.
Dropped: emoji (banned), Inter body (banned as default), captions under photos (Taste rule 1), a second fake portrait.

## 2. Direction (unslop five lines)
* **Product.** Proof that Joe ships real software, for recruiters and small business owners who need a builder.
* **Character.** Hands on, cheeky, exact.
* **World.** A builder's notebook: ruled paper, masking tape, marker labels, printouts of real screens taped in, pixel type off a terminal.
* **Moments.** The hero name card, and the folder stack where each project slides over the last with its real screen taped inside.
* **Signature.** The square pixel. JOE is drawn in pixels, and every status dot and bullet is a pixel square.

## 3. Tokens
Paper `#F5F4EF`, rule `#E2E0D8`, desk grid `#8E8D88`, ink `#171614`, ink 2 `#4A4843`, ink 3 `#6E6B64`.
Marker orange `#E2552F` (frame and arrows only).
Sticker fills: yellow `#F3C53F`, green `#1E9E5A`, deep green `#0F6B3B`, pink `#F2589B`, blue `#2B50D6`, mint `#C6EBD4`, cream `#F5E6B8`.
Text on stickers is ink, except blue and deep green which take paper. All pairs checked at 4.5:1 or better.

Type: IBM Plex Mono 500 caps for tabs and nav only, Gochi Hand for marker notes, Schibsted Grotesk 400 and 600 for everything else. The name is an SVG pixel drawing, not a font.

Spacing: 4px grid. Page gutter 16 mobile, 32 desktop. Sheet max width 1120.

Radius: stickers 6, buttons 4, photos 2, folder panels 0 with a 10px tab radius.

Motion (Emil rules): ease out `cubic-bezier(0.23, 1, 0.32, 1)`. Press scale 0.97 at 140ms. Card lift 2px at 200ms. One entrance on load: pixels of the name settle in under 700ms total, stickers land with a small rotate. No fade in on scroll. Everything off under `prefers-reduced-motion`.

## 4. Intentional waivers
Checked against Impeccable's detector on 2026-11-28. These are flagged on purpose:
* `nested-cards` on `.sheet`: the paper sheet sits on the desk, and the polaroid, post-it and printouts are taped onto it. That nesting is the metaphor.
* `codex-grid-background` on `body`: the desk is a cutting mat, as in the reference.
* `repeating-stripes-gradient` on `.sheet`: notebook ruling, as in the reference.
* `hard-offset-shadow` on `.btn`: the printed button sits on paper, with the blue offset as its one accent.

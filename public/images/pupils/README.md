# Pupil imagery — hero avatar stack

Client-supplied photography, used in the avatar stack on the coral stat card in
`src/components/sections/Hero.tsx`. **Not** placeholder stock — unlike
`../placeholder/`, these are intended to ship.

## Files

256×256 JPEG, square-cropped tight on the face. They render at 44px
(`h-11 w-11`), so the crop has to sit close to the head — a wider crop reads as
scenery rather than a person at display size. Sources are the four screenshots
in `<repo root>/Pupil Photos/`, kept outside `public/` so ~2MB of unoptimised
PNG isn't served.

| File | Source screenshot | Subject |
|---|---|---|
| `pupil-1.jpg` | `...012116.png` | Older teenager, red check shirt, reading |
| `pupil-2.jpg` | `...012300.png` | Girl in yellow, library, profile |
| `pupil-3.jpg` | `...012323.png` | Older teenager, blue shirt, at books |
| `pupil-4.jpg` | `...012042.png` | Young girl, red check shirt, outdoors |

Order is deliberate: `pupil-1` and `pupil-4` share a red check shirt from what
looks like the same shoot, so they sit at opposite ends of the row. Adjacent,
the repeated shirt is the first thing the eye catches.

## Two things to settle before launch

**Licensing.** The sources are screen captures of stock previews, so the
provenance and licence terms aren't recorded here. Confirm these are licensed
for commercial use before the site goes live, and replace them with the
full-resolution licensed originals rather than the screenshots. Note that the
free tiers of Pexels and Unsplash both prohibit imagery that implies
endorsement, and an avatar row on a card about Lisa's teaching record reads as
"these are my pupils" — a paid licence with a model release is the safe route,
particularly as these depict minors.

**Age range.** Lisa teaches National 5, Higher and Advanced Higher — S4 to S6,
roughly 15 to 18. `pupil-4` is primary-age and `pupil-2` reads as around 12–14.
They signal a younger market than the one the site sells to.

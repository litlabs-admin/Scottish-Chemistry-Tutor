# Placeholder imagery: must be replaced before launch

Every file in this folder is **third-party stock photography taken from the
BrightMind Framer template**. It shows people with no connection to Scottish
Chemistry Tutor.

Shipping these publicly would misrepresent the pupils and almost certainly
breach the template's asset licence. They are here only so the layout can be
reviewed with real images in place.

Nothing outside this folder is a placeholder. `../lisa-headshot.jpg` is the
client's own photograph and stays, as does `../pupils/`.

## What each file does, and what should replace it

| File | Used in | Needs |
|---|---|---|
| `hero-right.jpg` | `sections/Hero.tsx`, mosaic image, right (≥1440px only) | A pupil studying, portrait orientation, ~900px wide |
| `badge-1..4.png` | `ui/FloatingTile.tsx` via `Hero.tsx` and `CTA.tsx` | Cut-out figures on **transparent** backgrounds, ≥600px on the long edge. Current files are only ~300px and will soften if the tiles grow. |

The old `avatar-1..4.jpg` have been removed. The hero avatar stack now uses
client-supplied photography in `../pupils/` — see the README there.

`hero-left.jpg` has also been removed. The large left-hand mosaic image is now
`../tutoring-session.jpg`, supplied for the site rather than lifted from the
template.

## Where to change them

All references are direct `src` strings in the three components listed above.
Search the repo for `/images/placeholder/` to find every use. Keeping the same
filenames means a drop-in replacement needs no code change.

## Note on the two hero files

They arrived as AVIF data saved with `.jpg`/`.png` extensions, which breaks
`sharp` and Next's image optimiser. They have been transcoded to genuine JPEG.
If you re-download anything from the template capture, check the real format
with `file` before committing it.

# TipHog pig car and studio backdrop, for the Astro landing page

Notes for the Claude session working on the landing page.

These components are a web port of the iOS app's welcome and About screens
(`PigCarView.swift`, `PigCarStage.swift`, `StudioBackdrop.swift`). Positions, colors,
timings, and springs come from that Swift code. Don't re-tune them by eye unless
asked.

## Install

Copy the whole `pig-car/` folder to `src/components/pig-car/`. It has no npm
dependencies and needs no UI framework.

| File | What it is |
|---|---|
| `PigCar.astro` | The car and its animations |
| `StudioBackdrop.astro` | The mint backdrop. Wraps a section |
| `motion.ts` | Keyframe and spring helpers used by `PigCar` |
| `ExampleHero.astro` | The app's welcome screen as a hero. Adapt it or delete it |
| `images/` | Car layers and grain as WebP, about 150 KB in total |

## Use

```astro
---
import PigCar from '../components/pig-car/PigCar.astro';
import StudioBackdrop from '../components/pig-car/StudioBackdrop.astro';
---
<StudioBackdrop class="hero">
  <h1>TipHog</h1>
  <PigCar width="min(80vw, 440px)" dropDelay={200} />
</StudioBackdrop>
```

Lay out the section with your own class on `StudioBackdrop`. To style either element
from a page's scoped styles, use `:global(pig-car)` or `:global(studio-backdrop)`.

`PigCar` props:

| Prop | Default | |
|---|---|---|
| `width` | `min(80vw, 440px)` | Width of the car's body, any CSS length except `%` |
| `dropDelay` | none | Milliseconds before the coin drops in. Leave out to start with the coin in the slot |
| `shadow` | `rgb(10 84 64)` | Shadow color, a dark shade of the floor |
| `tips` | `true` | Float a tip amount up after each toss |
| `rocks` | `true` | Lean on the suspension now and then |

`StudioBackdrop` takes `color` (default `#32C89B`, the app's mint). If you change it,
change `shadow` to match.

## What it does

- The coin drops into the slot once the car is on screen and its images are ready.
- A click or tap tosses the coin. It flips, lands, the car squashes, and a tip floats up.
- It blinks every 3 to 6 seconds, and on taps and landings.
- It leans every 12 to 20 seconds. Idle movement stops while the car is off screen.
- With Reduce Motion on, nothing moves and the coin sits in the slot.
- Without JavaScript, the car shows with its coin in the slot.

## Things that will break it

- **No stacking context between `StudioBackdrop` and `PigCar`.** The pink glow under the
  car blends with the backdrop. A wrapper (or `pig-car` itself) with `transform`,
  `opacity` below 1, `filter`, `will-change`, `isolation`, or a `z-index` cuts it off
  and the glow turns into a pink smudge. This includes fade-in and scroll animations.
- **Put text before the car in the markup** so the coin flies in front of it. Leave
  room above the car: a tossed coin rises about half the car's width.
- **The section clips its overflow**, which hides the coin before it drops. Put anything
  that has to hang out of the section, such as a dropdown menu, outside it.
- **Images on another domain** (`build.assetsPrefix`) need CORS headers, or the light on
  the car disappears, since it uses the images as CSS masks.
- **A strict Content Security Policy** has to allow the small inline script in
  `StudioBackdrop`. It places the floor line before first paint. Without it, the line
  jumps into place once the main script loads.

## Good to know

- The artwork is 905px wide, so the car is sharp on 2x screens up to 450px wide. For
  anything bigger, export larger layers from the original icon artwork.
- The backdrop follows the car by itself when the layout changes. Lights widen partway
  on wide pages, which is the one intended difference from the app.
- Both are decorative. The car is `aria-hidden`, so don't rely on it to convey anything.
- Text uses `system-ui`, which is San Francisco only on Apple devices. The tip amount's
  font is set in `.tips :global(span)` in `PigCar.astro`.
- Tip amounts are always in US dollars. The app uses the device's currency.
- App copy style: plain wording, no em dashes.

## Tested

Type checked and built with Astro 5. Checked in Chromium, Firefox, and WebKit (Linux
builds) at phone and desktop sizes, with Reduce Motion, and without JavaScript. Not
tested on a real iPhone, in Safari on a Mac, or with Astro's `<ClientRouter />`.

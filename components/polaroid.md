# Polaroid

An instant photograph: a white frame with the thick foot, a recessed square window and a caption in script. Put a real image in the window, or let it draw a little scene in marker and felt tip. Tape it, pin it, clip it, pile it up.

![Polaroid examples](../screens/components/polaroid.jpg)

## Must know

- **Set:** `scene` or an `<img>` inside `PolaroidImage`; `develop`, `date`
- **Watch:** Scenes are hills, sea, house, night. For a drawing instead of a photo put it inside `PolaroidImage`: `<div className="grid size-full place-items-center bg-index-card"><Doodle … /></div>`
- **Keep:** A fresh photo develops from gray. The caption is script on the thick foot.

```tsx
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"

<Polaroid tape="top">
  <PolaroidImage date="'25 8 09">
    <img src="/august.jpg" alt="A hill in August, with a tree" />
  </PolaroidImage>
  <PolaroidCaption>august, finally</PolaroidCaption>
</Polaroid>

<Polaroid fastener="pin"><PolaroidImage scene="sea" /><PolaroidCaption>the ferry home</PolaroidCaption></Polaroid>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Photos, profiles, trips, team, memories.
- **Not for:** Screenshots of dense UI; logos.
- **Goes with:** tape, corkboard, hover-card, carousel

## How it behaves

- A new photo starts **blank cream and develops**: the drawing comes up pale and washed out, then reaches full color.
- The caption is there from the start, so nothing moves.
- Use it for image loading instead of a gray skeleton.

![Developing](../screens/interactions/polaroid-develop.jpg)

Timings used: soak 520 ms.

Source: [`original/src/components/ui/polaroid.tsx`](../original/src/components/ui/polaroid.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/polaroid.json`

## Props

**`Polaroid`** A `figure` and a Paper (`photo` stock, no printed rules): 16 rem wide, padded 14 px on the sides and top with a taller foot. Photographs are turned more than paper, up to 1.5 degrees. It takes every Paper prop except `stock`, `rules` and `as`.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `as` | `"figure" \| "div" \| "article"` | `"figure"` | The element; with `figure` the caption names the picture. |

**`PolaroidImage`** The photo window: square, recessed with an inner shadow, clipping its content. An `img` inside fills it (`object-cover`).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `scene` | `"hills" \| "sea" \| "house" \| "night"` |  | Draw a scene in the window in marker and felt tip (14 KB or so each in the lo tier; use it for placeholders and empty states, not for a hundred thumbnails). |
| `date` | `string` |  | A retro camera's date stamp in the corner (orange, glowing). |
| `develop` | `boolean` | `false` | The picture is milky when it appears and clears over half a second. Once per mount; instant with reduced motion. |
| `label` | `string` |  | Names a drawn scene (`role="img"`). Without it the scene is decoration. |
| `seed` | `string \| number` |  | Pins the hand of the drawing. |

**`PolaroidCaption`** A `figcaption` in the foot: script font at 26 px, centered, balanced, at least 3 rem high.

## Examples to copy

- [A polaroid](../original/src/docs/examples/polaroid/01-default.tsx): The frame, the recessed window, the caption in the foot. Here the window holds a drawn scene; a real photograph goes in the same place.
- [Four scenes, four ways to hold it up](../original/src/docs/examples/polaroid/02-scenes.tsx): Hills, sea, a house and a night sky, drawn in marker and felt tip. Taped, pinned, clipped and washi-taped; the sea has a date stamp.
- [Developing](../original/src/docs/examples/polaroid/03-developing.tsx): `develop` starts the picture milky and clears it. Change the key and it happens again; with reduced motion the picture is just there.
- [A photo wall](../original/src/docs/examples/polaroid/04-photo-wall.tsx): A real composition: photographs at different tilts, overlapping a little, with a sticker stuck on. The window takes anything: here every picture is a drawn scene, in an app it would be an `img`.

## Accessibility

- Give a real photograph its `alt` text as usual; the figure and figcaption name it for assistive technology. A drawn scene is decoration unless you pass `label`.
- The frame, window shadow, date stamp, veil, tape and fasteners are aria-hidden and pointer-events-none. The `date` stamp is decoration: if the date matters, say it in the caption or the alt text. Caption ink is 14:1 on the frame.
- The developing veil does not run with reduced motion or in calm density's flattened tilt; the picture is simply there.

Related: [paper](paper.md), [tape](tape.md), [card](card.md), [sticker](sticker.md). [All components](INDEX.md)

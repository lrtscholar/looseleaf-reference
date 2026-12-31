# Bookmark

A ribbon bookmark you can press. Unpressed, a dashed pencil ghost of a ribbon marks the place; pressed, the woven, edge-stitched cloth ribbon hangs there in its color and casts a short shadow. It is a Toggle underneath, so `aria-pressed`, Space and Enter come for free. `BookmarkRibbon` is the same ribbon as a page marker with no behavior.

![Bookmark examples](../screens/components/bookmark.jpg)

## Must know

- **Set:** `pressed`, `onPressedChange`, `tone`
- **Watch:** Needs an `aria-label`
- **Keep:** At rest a dashed pencil ghost shows where the ribbon would hang; pressed, a stitched cloth ribbon drops in with its own shadow. The ghost is what teaches the gesture.

```tsx
import { Bookmark, BookmarkRibbon } from "@/components/ui/bookmark"

<Card className="relative">
  <Bookmark className="absolute -top-1 end-6" defaultPressed onPressedChange={save}>
    Save this article
  </Bookmark>
  …
</Card>

<Paper className="relative"><BookmarkRibbon tone="grape" className="absolute -top-1 end-8" /></Paper>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Save for later, favorite, pin a chat, mark a chapter.
- **Not for:** Likes with counts (toggle), multi-select (checkbox).
- **Goes with:** index-card, card, item, notebook

## How it behaves

- **Off** is a dashed, see-through ribbon shape, like a cutting guide. **Hover** shows a faded preview of the ribbon in it. **On** fills it with a satin ribbon that has a fold highlight, stitched edges and a notched tail.
- The ribbon pops in (scale .9, -3deg to straight, 180 ms).
- Disabled stays a dashed outline.

![Toggling](../screens/interactions/bookmark-toggle.jpg)

Drawn states: rest, checked, disabled, hover. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/bookmark.tsx`](../original/src/components/ui/bookmark.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/bookmark.json`

## Props

**`Bookmark`** A Radix Toggle (a `button`) 2 rem wide and 3 rem high, with a hit area 6 px larger all round. It takes every Toggle prop. Its content is its accessible name (default "Bookmark"), visually hidden.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `Accent` | `"tomato"` | The ribbon's color: tomato, tangerine, lemon, grass, teal, sky, grape or bubblegum. |
| `pressed / defaultPressed / onPressedChange` | `boolean / boolean / (pressed: boolean) => void` |  | As Toggle: controlled or not. |
| `disabled` | `boolean` |  | A pale ghost that cannot be pressed. |
| `tilt / seed / size` | `boolean \| number / string \| number / [w, h]` |  | A seeded turn under 1.4 degrees (flat in calm density); pins the hand; the box in px for server-rendered drawings. |

**`BookmarkRibbon`** The ribbon alone, hanging: an aria-hidden, pointer-events-none `div` for a page marker. Place it with `absolute -top-1 end-6` on a sheet.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `Accent` | `"tomato"` | The ribbon's color. |

## Examples to copy

- [A bookmark](../original/src/docs/examples/bookmark/01-default.tsx): Press it: the ghost becomes a ribbon that settles in with a little turn. It is a toggle button, so Space and Enter work, and its state is `aria-pressed`.
- [Eight ribbons](../original/src/docs/examples/bookmark/02-tones.tsx): Every stationery accent. Each ribbon is woven and edge-stitched, lit from the upper left, a hair off straight.
- [Page markers](../original/src/docs/examples/bookmark/03-page-markers.tsx): `BookmarkRibbon` is the ribbon with no behavior: decoration that hangs out of the top of a sheet or a notebook.
- [A reading list](../original/src/docs/examples/bookmark/04-reading-list.tsx): A real use: save articles for later. Each card holds a Bookmark; the count follows. State lives in your app, as with any toggle.

## Accessibility

- Bookmark is a real toggle button: it announces "pressed" or "not pressed", it is reached by Tab and pressed with Space or Enter. Give it a name that says what it saves ("Save this article"); the name does not change with the state, `aria-pressed` does.
- The ribbon, its stitching and its ghost are aria-hidden decoration, so the state is never carried by color alone: `aria-pressed` and the ghost-versus-ribbon shape (dashed outline versus a filled tail) both tell it. Focus shows the standard focus ring around the box.
- The hit area is 44 x 60 px with its extension (24 px minimum). Windows high contrast replaces the drawing with a button outline, and a pressed bookmark fills with the system highlight color so the state is still visible; `aria-pressed` follows either way.

Related: [toggle](toggle.md), [notebook](notebook.md), [label-tag](label-tag.md), [card](card.md). [All components](INDEX.md)

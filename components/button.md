# Button

The thing you press. A marker-filled primary, a highlighter secondary, an inked outline, a whisper-box ghost, a solid red destructive and a hand-underlined link, in every shadcn size.

![Button examples](../screens/components/button.jpg)

## Must know

- **Set:** `variant`: default (terracotta, one per screen), outline, secondary, ghost, destructive, link; `size`: sm, lg, icon
- **Watch:** 36 px high, `lg` 40. For touch add `min-h-11`. Stretches in a Card or Page: `className="w-fit"`
- **Keep:** Hover swipes ink across, press moves the ink 1 px onto its shadow, focus draws a blue loop that bleeds past the box, disabled becomes dashes. Colored fills sit a hair off the outline.

```tsx
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <div className="flex gap-3">
      <Button>Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive" size="sm">Delete</Button>
      <Button asChild variant="link">
        <a href="/docs">Read the docs</a>
      </Button>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Every action. One terracotta `default` per screen, `secondary` yellow for the next most useful, `outline` for the rest, `ghost` in toolbars, `link` inside text.
- **Not for:** Two terracotta buttons in one view; navigation that should be a link.
- **Goes with:** button-group, icon, spinner, kbd

## How it behaves

| State | What you see |
|---|---|
| Rest | Hand-drawn ink outline, fill printed slightly off register |
| Hover (120 ms) | A second line appears at the bottom and right, like a shadow drawn with the same pen; the outline turns under 1deg; the fill shifts |
| Press (90 ms) | The button moves toward that line, the line disappears, the fill darkens |
| Outline variant | Hover washes yellow, press blushes terracotta |
| Ghost variant | A yellow marker swipe is wiped in from left to right behind the label (300 ms) |
| Disabled | Dashed pencil outline, gray label. Never just faded |
| Focus | Blue pen loop, drawn on |

- Only one filled terracotta button belongs in a view. The rest are outline or ghost.
- The shadow is **a line, never a blur**. Paper has soft shadows; ink does not.

![Keyboard focus](../screens/interactions/button-focus.jpg)

![States](../screens/interactions/button-states.jpg)

Drawn states: rest, hover, pressed, focus, disabled. They switch by CSS, so never rebuild them with background colors.

Timings used: press 90 ms, sheet 300 ms.

Source: [`original/src/components/ui/button.tsx`](../original/src/components/ui/button.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/button.json`

## Props

**`Button`** A real <button> (or, with asChild, any element you hand it) with a hand-drawn layer behind its label. The label stays DOM text in the hand font; the drawing is measured from the element, never from the text.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"default" \| "destructive" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"default"` | default = terracotta marker fill and an ink box; destructive = a solid red fill with paper lettering and a red box; outline = an inked box on paper; secondary = highlighter; ghost = a whisper of pencil that lights up under a highlighter swipe on hover; link = a blue felt underline that gets a second, heavier stroke on hover. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg"` | `"default"` | 36, 24, 32 and 40 px high (the shadcn sizes); the icon sizes are squares of 36, 24, 32 and 40. Compact density is one step tighter, calm two (and calm is hairline: a pencil.fine outline, a single-pass fill). In the xs sizes an Icon inside is drawn at the 12 px tier. |
| `asChild` | `boolean` | `false` | Render the child element instead of a <button> and give it the button's classes, data attributes and drawing (Radix Slot). The drawing is inserted inside the child. A disabled asChild element gets aria-disabled, tabIndex -1 and a swallowed click. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same button, also across remounts. Default: derived from useId(). |
| `className` | `string` |  | Merged last. `rounded-full`, as in upstream, makes a pill: the box is drawn with half-height corners (a hand-drawn circle on a square icon button) and `data-shape="pill"` is set. Other rounded-* classes do nothing, because the box is a drawing, not a border. |
| `disabled` | `boolean` | `false` | Dashed pencil box on a pale wash. A real disabled attribute on buttons, aria-disabled on asChild elements. |

**`buttonVariants`** The cva function behind Button, for styling a link or trigger like a button. Layout and typography classes only: the drawing comes from Button.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `ButtonVariant` | `"default"` | Same values as Button. |
| `size` | `ButtonSize` | `"default"` | Same values as Button. |
| `className` | `string` |  | Merged last. |

## Examples to copy

- [Variants](../original/src/docs/examples/button/01-variants.tsx): Six ways to hold a pen: marker, red pencil, ink, highlighter, pencil whisper and blue felt.
- [Sizes](../original/src/docs/examples/button/02-sizes.tsx): The shadcn heights (24, 32, 36, 40) and the square icon buttons. Icon buttons need an aria-label.
- [States](../original/src/docs/examples/button/03-states.tsx): Rest, hover, pressed, keyboard focus and disabled, forced with data attributes (data-hover, data-pressed, data-focus-visible) so they can be compared side by side. Hover any button yourself: the drawing tilts and lifts a shadow line.
- [As a link](../original/src/docs/examples/button/04-as-child-link.tsx): asChild draws the button on your own element. The drawing lands inside the anchor; a disabled link is announced as disabled and cannot be followed.
- [Saving, in three states](../original/src/docs/examples/button/05-loading-composed.tsx): A real save button: pressing it disables it while the request runs, says what is happening, and confirms. The label is text; nothing here needs an icon.
- [With an icon](../original/src/docs/examples/button/06-with-icon.tsx): Icons sit before or after the label. Button tightens its padding when it sees one, sizes the pencilled icon to 16 px (12 px in xs) and keeps the drawing behind both.
- [Icon buttons](../original/src/docs/examples/button/07-icon-buttons.tsx): Square buttons for one glyph, in the four icon sizes. Give each an aria-label; the drawing is decorative. The last one is a real toggle that swaps its icon.
- [Loading, with a spinner](../original/src/docs/examples/button/50-loading-spinner.tsx): The shadcn pattern: a Spinner in front of the label inside a disabled button. The first and last are the static state (disabled buttons are dashed). Press the second to watch a request go through: it is `aria-disabled` while it works instead of `disabled`, so keyboard focus stays on it.
- [Text and icon buttons, size by size](../original/src/docs/examples/button/51-size-pairs.tsx): Each height comes with its square twin: `sm` and `icon-sm` (32 px), default and `icon` (36 px), `lg` and `icon-lg` (40 px), and our extra `xs` pair at 24 px. Put them side by side and the labels and glyphs line up on one baseline.

## Accessibility

- Renders a native <button>: Enter and Space activate, Tab focuses, disabled removes it from the tab order.
- Keyboard focus draws a blue felt ring (3:1 against paper and desk); a plain outline is used until the drawing exists and in Windows high contrast, where the drawn layer is replaced by a real border.
- The drawing is aria-hidden, pointer-events: none and never focusable. Labels are ink on paper, marker or highlighter (4.6:1 or better).
- With asChild on a link, the element keeps its own role and href; disabled links are announced with aria-disabled.
- Reduced motion removes the hover tilt, the fill nudge and the underline swipe.

Related: [button-group](button-group.md), [toggle](toggle.md), [dropdown-menu](dropdown-menu.md), [spinner](spinner.md). [All components](INDEX.md)

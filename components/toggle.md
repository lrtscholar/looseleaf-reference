# Toggle

A two-state button that stays down: a whisper of pencil box at rest, and a highlighter body that snaps into register when it is on. Same Radix behavior and variants as shadcn.

![Toggle examples](../screens/components/toggle.jpg)

## Must know

- **Set:** `pressed`, `onPressedChange`, `variant`
- **Watch:** Icon only needs `aria-label`
- **Keep:** The highlighter body snaps into register when it goes on. Change the word too: Watch, Watching.

```tsx
import { Toggle } from "@/components/ui/toggle"
import { Icon } from "@/components/ui/icon"

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Toggle aria-label="Toggle visibility">
        <Icon name="eye" />
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <Icon name="bell" />
        Follow
      </Toggle>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Mute, follow, bold, watch.
- **Not for:** Settings with a label at the left (switch).
- **Goes with:** toggle-group, tooltip

## How it behaves

- **On** is a yellow marker fill that pops in slightly turned (180 ms). **Off** fades in 90 ms.
- Press nudges it down 90 ms like a button.

![States](../screens/interactions/toggle-states.jpg)

Drawn states: rest, hover, checked, focus. They switch by CSS, so never rebuild them with background colors.

Timings used: press 90 ms.

Source: [`original/src/components/ui/toggle.tsx`](../original/src/components/ui/toggle.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/toggle.json`

## Props

**`Toggle`** A Radix Toggle (a real <button aria-pressed>) with a hand-drawn layer behind its content. Pressed state is data-state=on in CSS, so pressing never redraws anything: the highlighter body fades in, settles from a slight turn and snaps into register while the pointer is down.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"default" \| "outline"` | `"default"` | default = a whisper of pencil box that turns into a fine-liner box with a highlighter body when on; outline = an inked box at rest that gets the body inside it. |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | 36, 32 and 40 px high, with the same minimum widths (icon squares). Compact density is one step tighter, calm two. |
| `tone` | `"hi" \| "marker"` | `"hi"` | The color of the body when on: yellow highlighter, or terracotta marker for a louder switch. |
| `pressed / defaultPressed / onPressedChange` | `Radix` |  | Controlled and uncontrolled state, exactly as Radix Toggle. |
| `asChild` | `boolean` | `false` | Render your own element with the toggle's classes, state attributes and drawing inside it (Radix Slot). |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same toggle, also across remounts. Default: derived from useId(). |

**`toggleVariants`** The cva function behind Toggle (also used by ToggleGroupItem). Layout and typography classes only: the drawing comes from the component.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"default" \| "outline"` | `"default"` | Same values as Toggle. |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | Same values as Toggle. |
| `className` | `string` |  | Merged last. |

## Examples to copy

- [Variants](../original/src/docs/examples/toggle/01-variants.tsx): Default is a whisper of pencil that becomes a highlighted, boxed button when it is on. Outline keeps its ink box the whole time. Icon-only toggles need an aria-label.
- [Sizes, tones and disabled](../original/src/docs/examples/toggle/02-sizes-and-states.tsx): Three heights, the terracotta marker for a louder switch, and disabled toggles: a dashed pencil box, and a pale wash if it is on.
- [A follow button](../original/src/docs/examples/toggle/03-follow-button.tsx): A controlled toggle: the state lives in your component, the label says what pressing does, and a status line says what happened, so nothing depends on the highlighter.
- [Demo](../original/src/docs/examples/toggle/50-demo.tsx): Official `toggle-demo`: a small outline toggle with a bookmark and a word. shadcn fills the bookmark blue when it is on; this one keeps its highlighter body and writes the bookmark in blue felt tip, because a drawn line has no fill to change. Space or Enter toggles it.
- [Disabled](../original/src/docs/examples/toggle/51-disabled.tsx): Official `toggle-disabled`: an icon-only toggle with `disabled`. It is drawn as a dashed pencil-gray box and takes no pointer or keyboard. (The original's label says \"italic\" on an underline; this one says what it shows.)
- [Large](../original/src/docs/examples/toggle/52-lg.tsx): Official `toggle-lg`: `size=\"lg\"`, 40 px tall (36 in compact density, 32 in calm), for touch-first toolbars.
- [Outline](../original/src/docs/examples/toggle/53-outline.tsx): Official `toggle-outline`: `variant=\"outline\"` keeps a felt-tip box around the toggle whether it is on or off; the default variant is only a whisper of pencil until it is pressed.
- [Small](../original/src/docs/examples/toggle/54-sm.tsx): Official `toggle-sm`: `size=\"sm\"`, 32 px tall, for dense toolbars.
- [With text](../original/src/docs/examples/toggle/55-with-text.tsx): Official `toggle-with-text`: an icon and a word. With a visible word the toggle needs no `aria-label`, and the highlighter body stretches to fit both.

## Accessibility

- Renders a native <button> with aria-pressed: Enter and Space press it, Tab focuses it, disabled removes it from the tab order.
- An icon-only toggle needs a name: pass aria-label ("Bold"). Keep the label the same when the state changes, and let aria-pressed say on or off.
- On is never told by hue alone: the toggle gains a solid fine-liner box and a filled body, and the drawn body sits under the label at 12:1 (highlighter) or 4.6:1 (marker).
- Keyboard focus draws the blue felt ring (3:1 against paper and desk); Windows high contrast swaps the drawing for a real border and the browser's own pressed styling.
- aria-invalid draws the box in red pencil (again over the body when the toggle is down), so the cue is a line and not only a color.
- Reduced motion removes the settle, the hover tilt and the snap.

Related: [toggle-group](toggle-group.md), [button](button.md), [checkbox](checkbox.md), [switch](switch.md). [All components](INDEX.md)

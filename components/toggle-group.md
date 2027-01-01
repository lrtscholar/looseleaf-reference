# Toggle Group

A row of toggles that belong together: pick one (alignment) or several (bold, italic, underline). Joined outline items share one hand-drawn box with a pencil seam between them; the highlighter body marks what is on.

![Toggle Group examples](../screens/components/toggle-group.jpg)

## Must know

- **Set:** `type="single"`, `value`, `onValueChange`, `variant="outline"`
- **Watch:** Single can be cleared: ignore an empty value. Parts not chosen are see-through: on the desk put it on a slip. `size="lg"` for touch. It must fit on one line: when it wraps, one outline runs around both rows. For many choices use `Badge` buttons or several groups
- **Keep:** Joined items share one box with pencil seams; the chosen one is filled with highlighter.

```tsx
import { Icon } from "@/components/ui/icon"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Example() {
  return (
    <ToggleGroup type="single" variant="outline" defaultValue="list" aria-label="View">
      <ToggleGroupItem value="list" aria-label="List">
        <Icon name="list" />
      </ToggleGroupItem>
      <ToggleGroupItem value="grid" aria-label="Grid">
        <Icon name="layout-grid" />
      </ToggleGroupItem>
      <ToggleGroupItem value="menu" aria-label="Compact">
        <Icon name="menu" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** View switch, alignment, days of the week, filters.
- **Not for:** Navigation (tabs); more than about seven.
- **Goes with:** card, chart, table

## How it behaves

- One outline around all the options with pencil lines between them. The chosen one is filled with marker.
- Pointing at the chosen one deepens its yellow.

![Group](../screens/interactions/toggle-group-states.jpg)

Drawn states: rest, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/toggle-group.tsx`](../original/src/components/ui/toggle-group.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/toggle-group.json`

## Props

**`ToggleGroup`** A Radix ToggleGroup (single: a radio group; multiple: a toolbar). With variant outline and spacing 0 the group is the ink host and draws the one box around every item; otherwise the items draw themselves. It passes variant, size, spacing and tone down to its items.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `type` (required) | `"single" \| "multiple"` |  | single = at most one item is on (radio semantics); multiple = any number (aria-pressed buttons). |
| `variant` | `"default" \| "outline"` | `"default"` | Same as Toggle. |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | Same as Toggle. |
| `aria-invalid` | `boolean` |  | Marks the choice as wrong (a Form's `FormControl` sets it). The shared box of an outline group turns red pencil; separate toggles each draw a red box. An item's own `aria-invalid={false}` wins; a disabled group stays graphite. Put the group in a `Field` and it keeps the width of its buttons (a vertical Field stretches every other child). |
| `spacing` | `number` | `0` | Gap between items in the spacing scale (4 px units). 0 joins them: outline items share one box and the seams between them. |
| `tone` | `"hi" \| "marker"` | `"hi"` | The color of an item's body when it is on. |
| `orientation` | `"horizontal" \| "vertical"` |  | Vertical stacks the items, stretches them to one width, and moves the roving focus to the up and down arrows. |
| `value / defaultValue / onValueChange` | `Radix` |  | Controlled and uncontrolled state: a string for single, a string[] for multiple. |
| `disabled` | `boolean` | `false` | Disables every item; the joined box turns into a dashed pencil box. |
| `seed` | `string \| number` |  | Pins the hand of the group's box. |

**`ToggleGroupItem`** A Radix ToggleGroup item: a toggle that reads variant and size from its group. In a joined group it draws only its seam (at the edge it shares with the item before it), its body and its focus ring.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | The item's value in the group. |
| `variant / size` | `as Toggle` |  | Used only when the group does not set them. An item that asks for outline in a group with no variant draws a box of its own (the group draws none); only a group with variant outline and spacing 0 shares one box. |
| `asChild` | `boolean` | `false` | Render your own element (Radix Slot). |
| `seed` | `string \| number` |  | Pins the hand of this item. |

## Examples to copy

- [Pick one](../original/src/docs/examples/toggle-group/01-single.tsx): type=single: one item is on, clicking it again clears it. Joined outline items share one box; the seam between two items is a short pencil stroke at the edge they share.
- [Pick several](../original/src/docs/examples/toggle-group/02-multiple.tsx): type=multiple: any of the items can be on at once, and each one knows its own state. Icon items need names; hand-lettered items are just text in the script font. The sample line follows the group.
- [Joined, separate, vertical](../original/src/docs/examples/toggle-group/03-variants-spacing.tsx): Outline items that touch share one box. Give them spacing and each keeps its own. Borderless items only whisper their seams. Vertical groups stack and use the up and down arrows.
- [A view switcher](../original/src/docs/examples/toggle-group/04-view-switcher.tsx): The group in a card header, driving what the card shows. Every item has a name; the current view is also written out in the description.
- [In a field](../original/src/docs/examples/toggle-group/05-in-a-field.tsx): A group of days inside a Field keeps the width of its buttons, and `aria-invalid` (a Form's FormControl sets it) draws the one shared box in red pencil, like any invalid field. Pick a day and it turns back to ink.
- [Demo](../original/src/docs/examples/toggle-group/50-demo.tsx): Official `toggle-group-demo`: three outline toggles, any number of them on (`type=\"multiple\"`). Joined outline items share one felt-tip box with a drawn seam between them. One label differs from the original, which calls the underline \"strikethrough\".
- [Disabled](../original/src/docs/examples/toggle-group/51-disabled.tsx): Official `toggle-group-disabled`: `disabled` on the group disables every item. The items are drawn as dashed pencil gray, and none of them can be focused or toggled.
- [Large](../original/src/docs/examples/toggle-group/52-lg.tsx): Official `toggle-group-lg`: `size=\"lg\"` on the group sizes every item. The default variant has no box, so the items are only seams and a highlighter body when on.
- [Outline](../original/src/docs/examples/toggle-group/53-outline.tsx): Official `toggle-group-outline`: `variant=\"outline\"` with `type=\"multiple\"`. The group draws one box around all its items, so the three read as a single control.
- [Small](../original/src/docs/examples/toggle-group/54-sm.tsx): Official `toggle-group-sm`: `size=\"sm\"` with `type=\"single\"`, so turning one on turns the others off. Arrow keys move between items and the group is one tab stop.
- [Single](../original/src/docs/examples/toggle-group/55-single.tsx): Official `toggle-group-single`: `type=\"single\"`, at most one item on; pressing the one that is on turns it off again, so the group can also hold nothing.
- [Spacing](../original/src/docs/examples/toggle-group/56-spacing.tsx): Official `toggle-group-spacing`: `spacing={2}` pulls the items apart, so each keeps a box of its own. shadcn fills the icon with a color when an item is on; here each item keeps its highlighter body and writes its icon in that color instead (a drawn line has no fill to change).

## Accessibility

- Roving focus by Radix: the group is one tab stop, the arrow keys (left and right, or up and down when vertical) move between items and loop, Home and End jump to the ends, Space and Enter press.
- single is announced as a radio group with checked items; multiple as a toolbar of pressed buttons. Give the group an aria-label and every icon-only item its own.
- On is never told by hue alone: a filled body sits under the item, and (separate items) a solid box replaces the whisper box.
- The focus ring is drawn on the item and lifted above its neighbors; Windows high contrast falls back to real borders and the browser's focus ring.
- In right-to-left layouts the seams move to the other edge; the drawing is mirrored by the recipe, not by CSS.

Related: [toggle](toggle.md), [button-group](button-group.md), [tabs](tabs.md), [radio-group](radio-group.md). [All components](INDEX.md)

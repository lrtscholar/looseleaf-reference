# Button Group

Buttons, fields and printed cells joined into one row (or column) that share their seams: the edge two neighbors have in common is drawn once, by the one before, or by a pencil separator you put between them.

![Button Group examples](../screens/components/button-group.jpg)

## Must know

- **Set:** `orientation`
- **Watch:** Children are ordinary `Button`s, usually `variant="outline"`
- **Keep:** Neighbors share one drawn seam, so the group reads as one printed strip and not as boxes side by side.

```tsx
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <ButtonGroup aria-label="Range">
        <Button variant="outline">Years</Button>
        <Button variant="outline">Months</Button>
        <Button variant="outline">Days</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary">Copy</Button>
        <ButtonGroupSeparator />
        <Button variant="secondary">Paste</Button>
      </ButtonGroup>
      <ButtonGroup>
        <ButtonGroupText>https://</ButtonGroupText>
        <Input aria-label="Host" placeholder="example.com" />
        <Button>Go</Button>
      </ButtonGroup>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Split buttons, view switches, steppers beside a field, mail toolbars.
- **Not for:** Unrelated actions; more than five buttons.
- **Goes with:** button, input-group, dropdown-menu

## How it behaves

- Neighbors do not share one perfect divider. Each cell keeps its own hand-drawn edge, so a joined group shows **two slightly separate pen lines** between cells.
- Hover, press and focus belong to the single cell. The drop line runs under that cell only.
- In the message composer, turning on voice mode switches the text field to dashed "disabled" paper and the icon to solid yellow.

![States](../screens/interactions/button-group-states.jpg)

Source: [`original/src/components/ui/button-group.tsx`](../original/src/components/ui/button-group.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/button-group.json`

## Props

**`ButtonGroup`** A role=group flex row. It does not draw anything itself: every child (Button, Input, a Select trigger, ButtonGroupText) is its own hand-drawn host, and the group trims the drawing where they meet: a child that is not first loses its start edge, and one that sits before a ButtonGroupSeparator loses its end edge, so a seam is one stroke, not two. A focused child is never trimmed, so its ring stays whole.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Vertical stacks the children and trims their top edges instead. Right-to-left layouts trim the other side. |
| `aria-label` | `string` |  | Name the group when the buttons do not explain themselves ("Range", "Text style"). |

**`ButtonGroupText`** A printed cell in the row ("https://", "@", "kg"): a paper-shade body under an ink box, real text in the hand font. Not a control: it has no hover or focus.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `asChild` | `boolean` | `false` | Render your own element, e.g. a <label htmlFor>, with the cell's drawing inside it. |
| `seed` | `string \| number` |  | Pins the hand of this cell. |

**`ButtonGroupSeparator`** A Separator (pencil, vertical by default) that stretches to the group's height and takes the place of the two edges around it. Takes every Separator prop: variant, orientation, decorative.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `orientation` | `"horizontal" \| "vertical"` | `"vertical"` | Use horizontal in a vertical group. |

**`buttonGroupVariants`** The cva function behind ButtonGroup, for laying out another container the same way.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Same as ButtonGroup. |

## Examples to copy

- [A row of buttons](../original/src/docs/examples/button-group/01-basic.tsx): Outline buttons side by side share their seams: the edge between two of them is drawn once. Icon buttons, and a column, work the same way.
- [Cells, fields and separators](../original/src/docs/examples/button-group/02-cells-fields-separators.tsx): A printed cell, an input and a button in one row; two highlighter buttons split by a pencil line; a split button. Filled buttons want a separator, since two markers touching would just be one big blot.
- [A sourdough order](../original/src/docs/examples/button-group/03-order-card.tsx): The group doing a job: a quantity stepper whose number is a printed cell, a size chooser that is a row of buttons, and a primary action to finish. The status line says what the stepper did.
- [A mail toolbar (groups in a group)](../original/src/docs/examples/button-group/50-mail-toolbar.tsx): The shadcn demo: a ButtonGroup of ButtonGroups. A back button, two text buttons, and a Snooze button joined to a menu trigger whose slip has groups, a destructive row and a sub-menu with a radio choice. Groups put a gap between them; each keeps its own seams.
- [Nested: pages and arrows](../original/src/docs/examples/button-group/51-nested-pagination.tsx): Two groups inside one: five numbered buttons and a previous/next pair. The page you are on is a highlighter button (`aria-current=\"page\"`), the arrows stop at the ends, and the status line says where you are.
- [Sizes](../original/src/docs/examples/button-group/52-sizes.tsx): A group takes the size of its buttons: give every child the same `size` and the same height, and use the matching square size (`icon-sm`, `icon`, `icon-lg`) for the icon button at the end. Extra small is ours.
- [A button with a menu (Follow)](../original/src/docs/examples/button-group/53-follow-menu.tsx): A split button the way social apps use it: the main action toggles (Follow / Following, with `aria-pressed`) and the chevron opens every other thing you can do with the conversation. The menu's last row is the destructive one.
- [A select, a field and a send button](../original/src/docs/examples/button-group/54-currency-select.tsx): A Select trigger, an Input and a Button share seams like any other children, in two groups side by side. The trigger shows only the symbol; the list beneath explains each one. Try changing the currency and sending.
- [A button that opens a popover](../original/src/docs/examples/button-group/55-agent-popover.tsx): The chevron half of a split button can open anything, not only a menu: here a slip with a text area and a few lines of explanation. The popover is named with aria-label (Radix gives it role=dialog), and focus goes back to the chevron when it closes.
- [A message composer (with an input group)](../original/src/docs/examples/button-group/56-message-composer.tsx): A plain add button, then an InputGroup with a toggle inside it: the group's own box holds the field and the voice button. Turning voice mode on disables the field and changes its prompt; the toggle is `aria-pressed` and lights up as a highlighter.

## Accessibility

- The group is role=group: give it an aria-label when the buttons alone do not say what they belong to. It adds no keyboard behavior of its own; Tab visits each control in order (use ToggleGroup for one tab stop with arrow keys).
- A separator between buttons is decorative (role=none); the buttons keep their own names and states.
- A focused child is lifted above its neighbors and keeps its whole blue felt ring; in Windows high contrast the drawing is replaced by each control's real border.
- ButtonGroupText is plain text: give an input it labels a real label (use asChild with <label htmlFor>) or an aria-label.

Related: [button](button.md), [toggle-group](toggle-group.md), [input-group](input-group.md), [separator](separator.md), [dropdown-menu](dropdown-menu.md). [All components](INDEX.md)

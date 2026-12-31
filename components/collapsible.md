# Collapsible

One panel that folds away behind a trigger. Minimal by design: the panel slides, and if you ask for it, writes a margin brace beside its text. The chevron indicator turns over the same way the accordion's does.

![Collapsible examples](../screens/components/collapsible.jpg)

## Must know

- **Set:** `defaultOpen`; `bracket="curly"` on the content
- **Watch:** No brace without `bracket`
- **Keep:** Ask for the brace and it is written beside the panel as it opens.

```tsx
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleIndicator, CollapsibleTrigger } from "@/components/ui/collapsible"

export function Example() {
  return (
    <Collapsible className="w-[350px]">
      <CollapsibleTrigger asChild>
        <Button variant="link">
          Show details
          <CollapsibleIndicator />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent bracket="curly">Folded away until you ask.</CollapsibleContent>
    </Collapsible>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** "Show 4 more", advanced options, a quoted email.
- **Not for:** Several sections that belong together (accordion).
- **Goes with:** button, item, field

## How it behaves

- The repositories example opens to a stack of **colored paper strips** (yellow, blue, green), each at its own slight angle, revealed from the top down in 300 ms.
- As a link trigger: hover doubles the blue underline. Open content gets a **blue curly brace** drawn beside it (600 ms), and on closing the brace is cut off with the height.
- The chevron turns with the settle overshoot (300 ms).

![States](../screens/interactions/collapsible-states.jpg)

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/collapsible.tsx`](../original/src/components/ui/collapsible.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/collapsible.json`

## Props

**`Collapsible`** The Radix Collapsible root (also `group/collapsible`, for your own state-dependent classes).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` |  | Controlled and uncontrolled state. |
| `disabled` | `boolean` | `false` | The trigger stops toggling. |

**`CollapsibleTrigger`** Any button (use `asChild` with a Button). Radix sets `aria-expanded` and `aria-controls` on it. It carries `group/collapsible-trigger`, which is what the indicator inside it reads its state from, so collapsibles can nest.

**`CollapsibleContent`** The panel. It slides open and shut with a height animation that clips the text only while it moves, so a focus ring or ink bleed inside an open panel is never cut (upstream's animated `overflow-hidden` cuts it for good).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `bracket` | `"curly" \| "square" \| false` | `false` | Draw a margin bracket beside the opened content and let the text soak in. Wraps the children in one element. |

**`CollapsibleIndicator`** A hand-drawn chevron that turns over when the Collapsible is open. Put it inside the trigger; it takes the props of an Icon (`size`, `className`, `label`).

## Examples to copy

- [Starred repositories](../original/src/docs/examples/collapsible/01-repositories.tsx): The classic: a heading with a trigger button, one item always shown and the rest folded away. The panel slides open and shut.
- [Margin bracket and indicator](../original/src/docs/examples/collapsible/02-bracket.tsx): `bracket` writes a brace beside the opened text and lets it soak in; `CollapsibleIndicator` is the same chevron as the accordion's and turns over with the panel.
- [Show more](../original/src/docs/examples/collapsible/03-show-more.tsx): A composed card: the first three lines of a reading list are always there, the rest fold away behind a controlled trigger that says what it will do.

## Accessibility

- The trigger is a button with `aria-expanded` and `aria-controls`; Enter and Space toggle it. Closed content is not rendered.
- Give the trigger a name: visible text, or a `sr-only` span when it is an icon button.
- The brace and the chevron are decoration (aria-hidden); state is told by aria-expanded.
- Reduced motion opens and closes the panel at once.

Related: [accordion](accordion.md), [card](card.md), [button](button.md). [All components](INDEX.md)

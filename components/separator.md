# Separator

A rule that visually or semantically separates content, drawn by hand: pencil, ledger dashes, a squiggle, dots, a strip of tape, a running stitch or a torn edge of paper. Horizontal or vertical, with an optional centered label.

![Separator examples](../screens/components/separator.jpg)

## Must know

- **Set:** `variant`: pencil, dashed, wavy, dotted, tape, stitched, torn
- **Keep:** Pick the rule by meaning: pencil default, dashed for tear lines, stitched for joined, tape for a hard break, torn for another page.

```tsx
import { Separator } from "@/components/ui/separator"

export function Example() {
  return (
    <div className="w-72">
      <h4 className="font-bold">Field notes</h4>
      <p className="text-sm text-muted-foreground">Sketches and half-thoughts.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Blog</span>
        <Separator orientation="vertical" variant="wavy" />
        <span>Docs</span>
        <Separator orientation="vertical" variant="wavy" />
        <span>Source</span>
      </div>
      <Separator className="my-4" variant="stitched">or</Separator>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Between sections or groups.
- **Not for:** Between every row (item and table draw their own).
- **Goes with:** card, page, squiggle

## How it behaves

Source: [`original/src/components/ui/separator.tsx`](../original/src/components/ui/separator.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/separator.json`

## Props

**`Separator`** A Radix Separator (asChild is not offered: the element is the drawing's host). Without children it is a 1 px hairline whose drawing is centered on it and spills up to 12 px across it (a hairline host, so layout is exactly shadcn's). Along its length the host clips (`overflow-x: clip` for a horizontal rule, `overflow-y: clip` for a vertical one), so a rule that ends at the window edge never scrolls the page sideways. With children it becomes a labeled divider: two rules around your text.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Horizontal is h-px w-full; vertical is w-px h-full (give it a height in a flex row, or self-stretch). |
| `decorative` | `boolean` | `true` | As Radix: decorative rules are role=none and invisible to assistive tech; set false for a real thematic break (role=separator). |
| `variant` | `"pencil" \| "dashed" \| "wavy" \| "dotted" \| "tape" \| "stitched" \| "torn"` | `"pencil"` | pencil = a graphite line drawn against a ruler; dashed = ledger dashes; wavy = a felt-tip squiggle; dotted = ink dots; tape = a strip of kraft tape stuck across; stitched = a running stitch in marker thread; torn = a strip of paper torn along both edges. Calm density draws tape, stitched and torn as the pencil rule. |
| `children` | `ReactNode` |  | Puts a label in the middle ("or", "continue with"): two rules of the same variant either side, the text in the hand font. The label is real text, read by screen readers when the separator is decorative. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same rule. Default: derived from useId(). |

## Examples to copy

- [Seven ways to draw a line](../original/src/docs/examples/separator/01-styles.tsx): Pencil is the default. The others are for when a divider should say something: ledger dashes, a squiggle, dots, kraft tape, a running stitch, a torn edge.
- [Or continue with](../original/src/docs/examples/separator/02-with-a-label.tsx): Children turn the separator into a labeled divider: two rules and a word. Here it splits a sign-in card in two, the way every sign-in card does.
- [Vertical rules](../original/src/docs/examples/separator/03-vertical.tsx): In a flex row give the separator a height (h-5, or self-stretch). Each vertical rule is its own drawing, so no two are quite alike.
- [Between the sections of a page](../original/src/docs/examples/separator/04-page-sections.tsx): A torn strip where a page changes subject, a stitch where two things are joined, tape for the fold. Real headings and paragraphs stay real; the dividers are decoration.
- [Demo](../original/src/docs/examples/separator/50-demo.tsx): Official `separator-demo`: a heading and blurb, a horizontal rule, then three links divided by vertical rules. Both rules are pencil pulls; the vertical ones fill the height of their row.

## Accessibility

- Decorative by default (role=none), like shadcn: use decorative={false} only for a real thematic break, and give a labeled non-decorative separator an aria-label, since children of role=separator are presentational.
- A vertical separator that is not decorative gets aria-orientation=vertical from Radix.
- The drawing is aria-hidden and pointer-events: none. Until it exists, and in Windows high contrast, the rule is a plain 1 px line.
- Tape, stitched and torn are decoration; nothing about the meaning of a divider ever depends on them.

Related: [card](card.md), [item](item.md), [button-group](button-group.md), [paper](paper.md), [tape](tape.md). [All components](INDEX.md)

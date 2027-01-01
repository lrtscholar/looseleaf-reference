# Clipboard

A board with a spring clip holding a sheet of paper. The board is one drawn sheet (hardboard with the grain of its fiber, or colored plastic; a bevel lit from the upper left) that turns and casts its own shadow; the chrome clip is drawn over the paper it holds. The sheet is real DOM: put a form, a checklist or notes on it.

![Clipboard examples](../screens/components/clipboard.jpg)

## Must know

- **Set:** `tone`; `stock`, `rules` on `ClipboardPaper`
- **Watch:** At most 28rem wide. `ClipboardPaper` has lines: content in `OnLines`
- **Keep:** The chrome clip is drawn over the sheet it holds, and board, sheet and clip turn together.

```tsx
import { Clipboard, ClipboardPaper } from "@/components/ui/clipboard"

<Clipboard tone="teal">
  <ClipboardPaper as="form" aria-label="Sign-in sheet">
    <h3 className="font-script text-3xl font-bold">Visitors</h3>
    …
  </ClipboardPaper>
</Clipboard>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Checklists, sign-in sheets, forms done on site, daily tasks, inspections.
- **Not for:** A page's main column; more than one large one per view.
- **Goes with:** checkbox, field, paper, page

## How it behaves

Source: [`original/src/components/ui/clipboard.tsx`](../original/src/components/ui/clipboard.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/clipboard.json`

## Props

**`Clipboard`** A flex column at most 28 rem wide. It leaves 3.5 rem at the top for the clip and a 1.5 rem rim round the paper. Until it is measured (or given `size`) it wears a plain board.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `"hardboard" \| Accent` | `"hardboard"` | Hardboard, or a plastic board in tomato, tangerine, lemon, grass, teal, sky, grape or bubblegum. |
| `tilt / seed / size` | `boolean \| number / string \| number / [w, h]` |  | A seeded turn under 1.2 degrees (or degrees, or false); pins the hand; the box in px for server-rendered drawings. |

**`ClipboardPaper`** The sheet on the board: a Paper with ruled lines and a red margin by default, tucked 1.5 rem under the clip. Text starts 3.5 rem in, past the margin.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `as` | `"div" \| "section" \| "article" \| "form" \| "fieldset"` | `"div"` | The element. |
| `stock / rules / tape / tilt / seed` | `Paper props` |  | As on any sheet: graph paper, a torn edge, a strip of tape. |

## Examples to copy

- [A clipboard](../original/src/docs/examples/clipboard/01-default.tsx): Hardboard with the grain of its fiber, a chrome spring clip over the paper, and a checklist on the ruled sheet (each row is one 28 px line).
- [Hardboard and plastic](../original/src/docs/examples/clipboard/02-tones.tsx): The same board in hardboard and in colored plastic. The paper stays cream, so nothing on it changes contrast.
- [Graph paper and tape](../original/src/docs/examples/clipboard/03-taped-graph.tsx): The paper is a Paper: graph rules, a strip of tape across a corner, a small extra note taped on top.
- [A sign-in sheet](../original/src/docs/examples/clipboard/04-sign-in-sheet.tsx): A real form on the paper: a name, a visit, a button, and the visitors so far listed as they sign. The paper is a `form` with a label.

## Accessibility

- The board and the clip are aria-hidden decoration (the clip is an intrinsic `prop` drawn over the paper, with no pointer events); everything on the paper is ordinary content. Make the paper a `form`, `section` or `article` with a label when it means more than a block of text.
- Ink on the paper is 14:1. The paper is drawn on cream even on a colored board, so contrast never depends on the board's color. The clip hides in calm density; the tilt is zero there.
- Windows high contrast replaces the board with an outline; the paper keeps its own.

Related: [paper](paper.md), [notebook](notebook.md), [page](page.md), [index-card](index-card.md). [All components](INDEX.md)

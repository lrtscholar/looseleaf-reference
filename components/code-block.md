# Code block

A typed slip taped to the page: the file name in a typewriter face, the code on a two-color ribbon (red keywords and numbers, black for the rest), line numbers in the margin and a diff mode where removed lines are struck through in red pencil and added ones ticked in green. Ships its own small lexer for tsx, ts, jsx, js, css, json and bash.

![Code block examples](../screens/components/code-block.jpg)

## Must know

- **Set:** `code`, `language`, `filename`, `diff`, `lineNumbers`
- **Keep:** A dark carbon slip taped at the top. In a diff, removed lines are struck in red pencil and added lines ticked in green.

```tsx
import { CodeBlock } from "@/components/ui/code-block"

export function Example() {
  return (
    <CodeBlock
      filename="src/notes/filter.ts"
      language="ts"
      lineNumbers
      code={`export const shown = picked.size
  ? notes.filter((n) => n.tags.some((t) => picked.has(t)))
  : notes`}
    />
  )
}

<CodeBlock diff filename="filter.ts" language="ts" code={patch} />
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Docs, developer tools, AI replies with code, config export.
- **Not for:** Plain text or logs of thousands of lines.
- **Goes with:** message, tabs, prompt-input, badge

## How it behaves

- Code sits on a **dark card taped to the page**. It is the only dark surface in the system.
- Copy gets the yellow swipe on hover, then says "copied" with a tick.
- Removed lines are struck through in red pencil and added ones get a green tick in the margin.
- **Gotcha**: on the yellow swipe the pale "copy" label is hard to read. Use dark ink there.

![Copy](../screens/interactions/code-block-copy.jpg)

Source: [`original/src/components/ui/code-block.tsx`](../original/src/components/ui/code-block.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/code-block.json`

## Props

**`CodeBlock`** A `figure` on a slip of paper, taped at the top. With `code` and no children it assembles a header (file name, `+/-` counts, copy button) and the content itself; with children you compose the parts.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `code` | `string` |  | The source. For a diff: unified diff lines (`+added`, `-removed`, ` context`). |
| `language` | `"tsx" \| "ts" \| "jsx" \| "js" \| "css" \| "json" \| "bash" \| "diff" \| "text"` |  | Default: from the file name, else plain text. Aliases (`typescript`, `sh`, `javascript`...) work. |
| `filename` | `string` |  | Typed at the top of the slip. |
| `lineNumbers` | `boolean` | `false` | Number the lines in the margin (generated content: never selected, never copied). |
| `diff` | `boolean` |  | Read the code as a diff. `language="diff"` turns it on too; give the code's own language with `filename`. |
| `wrap` | `boolean` | `false` | Wrap long lines instead of scrolling sideways. |
| `startLine` | `number` | `1` | The number of the first line. |
| `copyable` | `boolean` | `true` | Show the copy button of the default header. |
| `stock / tape / edge / tilt / fastener / seed` | `PaperProps` |  | It is a Paper: default `slip` stock with `tape="top"`. Any Paper prop works (a torn `receipt`, a kraft `stock`). |

**`CodeBlockHeader`** The typed line at the top, ruled off with a dashed pencil line (a drawn rule).

**`CodeBlockTitle`** The file name, or the language when there is none. Truncates.

**`CodeBlockStats`** `+14 -3` for a diff (green and red, with visually hidden 'Added' and 'Removed'); nothing for plain code.

**`CodeBlockActions`** A row for the header's buttons.

**`CodeBlockCopy`** Copies the code (a diff copies the result: context and added lines) with the Clipboard API, or a hidden textarea where it is missing. The icon turns into a tick and a polite status says 'Copied'. When nothing can copy it selects the code and asks for Ctrl+C.

**`CodeBlockContent`** The lines, in a scrolling `pre` (focusable, so the keyboard can scroll it) inside a host that draws the focus ring. Takes its own `code` and `language` to override the block's.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `code` | `string` |  | Show this instead of the block's code. |
| `language` | `string` |  | Language of `code`. |

## Examples to copy

- [A typed slip](../original/src/docs/examples/code-block/01-default.tsx): Pass `code`, a `filename` and a language: the header, the copy button and the lines come with it. Keywords are typed in red, functions struck twice, strings underscored.
- [A diff](../original/src/docs/examples/code-block/02-diff.tsx): Removed lines are struck through in red pencil, added lines are ticked in green, and the header counts them. Copy puts the result on the clipboard.
- [css, json and bash](../original/src/docs/examples/code-block/03-languages.tsx): The small lexer knows tsx, ts, jsx, js, css, json and bash. The language comes from the file name when you do not say. Long lines wrap with `wrap`.
- [In a reply](../original/src/docs/examples/code-block/04-in-a-chat.tsx): A code slip inside a message: it takes the width of the column and scrolls sideways when a line is long.

## Accessibility

- The code is real text in a `pre` > `code`, one `span` per line, each ending in a real newline (the last one does not): select, copy, find-in-page and screen readers see the source, blank lines included. Line numbers are CSS generated content and are never selected. The visually hidden 'Added:' / 'Removed:' are `user-select: none`, so they stay out of a copied selection. The figure is named by the file name, or by the language.
- The scrolling body is a tab stop (`tabindex=0`) so a keyboard user can scroll long lines; on :focus-visible a blue ring is drawn round it.
- Diff lines are `ins` and `del` elements with a visually hidden 'Added:' / 'Removed:'; the tick and the strike are aria-hidden and never the only signal. Git's `\ No newline at end of file` is read as a note, not as code.
- Contrast: ink on the slip 14:1, red ribbon 4.8:1, graphite comments and line numbers 5.9:1. Reduced motion changes nothing (there is no animation but the copied tick).
- Forced colors: the drawn rule and the ring step aside for real outlines; the strike and tick keep the text color.

Related: [bubble](bubble.md), [message](message.md), [attachment](attachment.md), [card](card.md), [paper](paper.md). [All components](INDEX.md)

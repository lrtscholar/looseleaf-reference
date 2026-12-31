# Typography

The type scale and a Prose wrapper for the notebook: script headings with a hand-drawn rule, body text in the hand at 17 px on a 1.7 line, blue felt links, marker bullets, mono code chips. Prose styles markup you did not write (markdown, CMS html, MDX).

![Typography examples](../screens/components/typography.jpg)

## Must know

- **Set:** `H1` to `H4`, `Lead`, `P`, `List`
- **Watch:** `H1` and `H2` draw a rule: `rule={false}` to drop it
- **Keep:** H1 and H2 carry a hand rule under them; bullets are red dots; links are blue felt.

```tsx
import { H1, Lead, P, InlineCode, Prose } from "@/components/ui/typography"

export function Article() {
  return (
    <article>
      <H1>Notes on keeping a notebook</H1>
      <Lead>A small argument you have with yourself.</Lead>
      <P>Run <InlineCode>npm run notes</InlineCode> to see them.</P>
    </article>
  )
}

export function Markdown({ html }: { html: string }) {
  return <Prose dangerouslySetInnerHTML={{ __html: html }} />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** All headings and text; Prose for markdown.
- **Not for:** Setting sizes by hand.
- **Goes with:** page, card, separator

Source: [`original/src/components/ui/typography.tsx`](../original/src/components/ui/typography.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/typography.json`

## Props

**`H1`** Page title: script 48 px bold, with a double hand-drawn rule.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `rule` | `boolean` | `true` | Draw the rule under the heading. |
| `seed` | `string \| number` |  | Picks which of the three hands draws the rule. Default: from useId(). |

**`H2`** Section title: script 36 px bold, with a single pencil rule.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `rule` | `boolean` | `true` | Draw the rule under the heading. |
| `seed` | `string \| number` |  | Picks which of the three hands draws the rule. |

**`H3`** Script 28 px bold.

**`H4`** Hand 20 px bold.

**`P`** Body paragraph: 17 px on a 1.7 line; a paragraph after a paragraph gets room.

**`Lead`** The line under a title: 20 px in the muted ink.

**`Large`** 18 px bold.

**`Small`** 14 px bold, tight.

**`Muted`** 14 px in the muted ink, for dates, captions and second lines.

**`List`** A bulleted list with marker-colored bullets; `ordered` makes it a numbered <ol> with script numerals. Children are <li>s.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `ordered` | `boolean` | `false` | Render an <ol>. |

**`InlineCode`** Code in a sentence: a mono chip on a paper-shade wash whose corners are not quite square.

**`Blockquote`** A quotation set into the text: a marker rule down the start edge and the words in the script role. For a pull quote with drawn quotation marks use Quote.

**`Prose`** Wraps raw markup and styles it, with one hoisted stylesheet scoped to `[data-slot="typography-prose"]` (in the components layer and written with :where(), so any utility class on a child still wins). At most 64 characters wide. Put `ll-not-prose` on a child to opt out. It styles, it does not sanitize: pass trusted or sanitized HTML.

## Examples to copy

- [The scale](../original/src/docs/examples/typography/01-scale.tsx): Every part in one page: headings with hand rules, a lead line, body text, a list, a quotation, inline code and the small sizes.
- [Prose: raw markup](../original/src/docs/examples/typography/02-prose.tsx): Plain HTML you did not style, straight from a markdown renderer: Prose gives it the notebook's type, spacing, links, lists, code and quotations.
- [An article on paper](../original/src/docs/examples/typography/03-article.tsx): The parts composed into a real page, with a mark or two from the marks family.
- [A plain table in prose](../original/src/docs/examples/typography/50-table.tsx): Official `typography-table` without its classes: a bare `<table>` inside Prose. The head is written in the script face over a felt rule and every row has a pencil line under it. Reach for the Table component when the table is data rather than text.

## Accessibility

- Real elements with their real semantics: h1 to h4, p, ul/ol, blockquote, code. Nothing here changes the outline or the reading order.
- Body text is the hand at 17 px in ink on paper (14:1); muted text is the muted-foreground token (4.5:1 or better on paper and on the desk); links are blue felt (7:1) and bold with a thick underline, never color alone.
- The hand-drawn heading rule is a baked alpha mask painted by ::after; browsers without mask support keep a plain pencil border. Windows high contrast paints the rule with system text color.
- Line length is capped at 64 characters in Prose; long words wrap and code blocks scroll sideways (a table wider than the column needs a scrolling wrapper of its own).

Related: [lettering](lettering.md), [quote](quote.md), [handwritten](handwritten.md), [label](label.md). [All components](INDEX.md)

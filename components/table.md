# Table

Rows and columns on a ruled page. Every rule is a pencil pull drawn once by the pen and printed by CSS (so a hundred rows cost no drawings), the header has an accountant's double rule, and a hovered or selected row is a highlighter swipe.

![Table examples](../screens/components/table.jpg)

## Must know

- **Set:** `sticky`; `data-state="selected"` on a row
- **Watch:** Put it in `grid-cols-1` or `min-w-0` or it widens the page. `tilt={false}` on its sheet. On phones turn rows into a list: guide/apps.md, "Patterns people ask for"
- **Keep:** Headings are blue over an accountant's double rule; a selected row is one highlighter swipe; numbers align right in tabular figures.

```tsx
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function Example() {
  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow data-state="selected">
          <TableCell className="font-bold">INV001</TableCell>
          <TableCell className="text-end">$250.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Records to compare, invoices, admin lists.
- **Not for:** Under four rows of simple facts (item); phones with many columns.
- **Goes with:** badge, pagination, checkbox, dropdown-menu

## How it behaves

- Rows are divided by pencil lines; the header has a double line and blue names.
- **Hover** lays a faint yellow over the row, slightly wider than the table. **Picking** a row makes it solid marker yellow.
- Status is a colored word (green Paid, red Overdue), with no pill around it.
- **Sorting** highlights that header and swaps its double chevron for one arrow. Picked rows keep their marker when they move.
- "Select all" shows a drawn dash when only some rows are picked, and a tick when all are.

![Rows](../screens/interactions/table-rows.jpg)

Source: [`original/src/components/ui/table.tsx`](../original/src/components/ui/table.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/table.json`

## Props

**`Table`** A `<table>` in a scroll container. The container is padded 12 px and pulled back by 12 px (layout unchanged) so a focus ring or swipe at the edge is not clipped. `className` goes to the table, `containerClassName` to the container. The other parts read a context from it and throw a readable error when used outside a `Table` (a browser would drop a stray `<tr>` anyway).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `sticky` | `boolean` | `false` | Pin the header row to the top of the container while the body scrolls. Give the container a height with `containerClassName="max-h-72"`. The header takes `--ll-table-bg` (default the card color) so rows scroll under it. |
| `containerClassName` | `string` |  | Classes for the scroll container (height, max-width, a different bleed). The container's padding is transparent but real: it overlaps 12 px of whatever sits directly above or below the table, so keep a gap of at least 12 px (a `gap-4` or `mt-4` is plenty), or take the bleed away with `containerClassName="m-0 w-full p-0"` when nothing at the table's edge draws outside its box. |

**`TableHeader`** `<thead>`. Its row carries the double rule underneath.

**`TableBody`** `<tbody>`. Rows are ruled by hand; the last one is left open, as upstream does.

**`TableFooter`** `<tfoot>`. Bold text and the double rule turned upside down above the first row.

**`TableRow`** `<tr>`, 44 px tall (36 compact, 32 calm). Hover lights a 40% swipe; `data-state="selected"` (or `aria-selected="true"`) lights the full swipe. A row cannot hold an svg, so both are CSS.

**`TableHead`** `<th>`. Column names are written in the script font in blue felt (plain bold in calm density). `aria-sort` on it turns the label to ink; put your sort button inside.

**`TableCell`** `<td>`. Padded 12 px; a checkbox cell loses its end padding as upstream does.

**`TableCaption`** `<caption>` under the table, written in the script font.

## Examples to copy

- [Invoices](../original/src/docs/examples/table/01-invoices.tsx): The whole family: a header with a double rule, rows ruled by hand in pencil, a footer with its own double rule and a caption written underneath. Hover a row to see the swipe.
- [Data table](../original/src/docs/examples/table/02-data-table.tsx): Sorting, selection and pagination with plain React state and no extra dependency. A selected row is a highlighter swipe (`data-state=\"selected\"`), the sorted column says so with `aria-sort` and an arrow, and the header checkbox goes half-ticked when only some rows are chosen. Colored pencil text is 4.7:1 on paper but about 4:1 on the full swipe, so a chosen row writes its status in ink.
- [Sticky header](../original/src/docs/examples/table/03-sticky-header.tsx): `sticky` pins the header row while the body scrolls under it; `containerClassName=\"max-h-72\"` gives the scroller its height. The header carries the paper color (`--ll-table-bg`) and its own double rule.
- [Team billing](../original/src/docs/examples/table/04-team.tsx): A real screen: a card holding a table of people with faces, roles, a presence dot and what each seat costs, a highlighted row for the person you are looking at, a row button, and a footer with the total.
- [Demo](../original/src/docs/examples/table/50-demo.tsx): Official `table-demo`: seven invoices with a caption, a header, a footer total and a right-aligned amount column. The ruling is pencil: a double rule under the header, a hand-pulled line under each row, the accountant's pair above the total. Row rules are painted by CSS, so a long table costs no drawing per row.
- [Data table demo](../original/src/docs/examples/table/51-data-table-demo.tsx): Official `data-table-demo`, rebuilt with plain React state and no TanStack: filter the emails, sort the Email column, hide columns from the Columns menu, tick rows (the header box goes half-ticked when only some of a page are), and page with Previous and Next. Chosen rows are a highlighter swipe. The original's five rows fit on one page, so this one has twelve at five a page. The bordered, rounded wrapper is left off: the table is already ruled by hand.

## Accessibility

- Real table semantics: table, rowgroup, columnheader, row, cell. Nothing is drawn inside the table elements; the rules and swipes are painted with CSS pseudo-elements and are invisible to assistive technology.
- Mark the sorted column with `aria-sort="ascending" | "descending"` on its TableHead and put a `<button>` inside it (see the data table example); mark chosen rows with `data-state="selected"` and give their checkbox an accessible name.
- Windows high contrast replaces the painted rules and swipe with real cell borders and the system highlight colors.
- Hover only lights the swipe on pointers that can hover (and a row with an open menu, `aria-expanded`, stays lit). Reduced motion removes the fade.
- Contrast on the swipe: ink is 11:1 on the full (selected) swipe, but green and red pencil text drop to about 4:1 there (4.7:1 on paper). Write status words in ink on selectable rows, as the data table example does, or keep colored text out of them.
- Calm density (`data-density="calm"`) draws straight hairline rules, a plain bold header and a flat swipe, for dense data.

Related: [checkbox](checkbox.md), [scroll-area](scroll-area.md), [card](card.md), [avatar](avatar.md). [All components](INDEX.md)

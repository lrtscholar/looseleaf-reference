# Pagination

Page links as drawn buttons: each number is a Button around your own link, the page you are on is a block of highlighter, the arrows and the ellipsis are hand-drawn. It is just links, so it works with any router, or with plain hrefs and no JavaScript at all.

![Pagination examples](../screens/components/pagination.jpg)

## Must know

- **Set:** `isActive`, `size`
- **Watch:** Links are 36 px
- **Keep:** The current page is a block of highlighter.

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function Example() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="?page=1" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=1">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="?page=3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Tables, search results, archives.
- **Not for:** Feeds (load more).
- **Goes with:** table, button

## How it behaves

- The current page is a small yellow button. Every other page is ghost: nothing at rest, a marker swipe on hover.

![Hover](../screens/interactions/pagination-hover.jpg)

Source: [`original/src/components/ui/pagination.tsx`](../original/src/components/ui/pagination.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/pagination.json`

## Props

**`Pagination`** The `nav` landmark (`role="navigation"`, labeled "pagination"), centered.

**`PaginationContent`** The list (`ul`) of items.

**`PaginationItem`** One entry (`li`).

**`PaginationLink`** A page link: `<Button asChild>` around an `<a>`, so it is drawn (ghost, or secondary when active) and keeps your `href`, `target` and handlers. `buttonVariants()` on a bare anchor would give layout without the drawing, which is why this wraps a Button.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `isActive` | `boolean` | `false` | The current page: a block of highlighter, `aria-current="page"`, `data-active`. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "icon" \| "icon-xs" \| "icon-sm" \| "icon-lg"` | `"icon"` | A Button size. A page number is a square icon button. |
| `disabled` | `boolean` | `false` | For a link that goes nowhere (the first page's Previous): drawn dashed, `aria-disabled`, out of the tab order, its click swallowed (your onClick does not run). |

**`PaginationPrevious`** A labeled link ("Go to previous page") with a drawn chevron. The word "Previous" hides on phones; the label stays.

**`PaginationNext`** The same, pointing on ("Go to next page").

**`PaginationEllipsis`** Three pencil dots for the pages left out; hidden from assistive technology with an `sr-only` "More pages".

## Examples to copy

- [Default](../original/src/docs/examples/pagination/01-default.tsx): The shadcn demo: Previous, three numbers with the second current, an ellipsis, Next. The current page is a block of highlighter; point at another and it wears the wash.
- [Controlled, with gaps](../original/src/docs/examples/pagination/02-controlled.tsx): Nine pages with the classic windowing: the first and last always show, the current page has a neighbor on each side, the rest fold into ellipses. Previous is inert on page 1 and Next on page 9; the links have real hrefs, so open in a new tab works.
- [Simple pager](../original/src/docs/examples/pagination/03-simple.tsx): Previous, a line of text, Next: for a feed or a list you page through. Sizes are Button sizes; here the arrows are square icon buttons with a label of their own, and a load-more link uses the large size.
- [Table footer (composed)](../original/src/docs/examples/pagination/04-table-footer.tsx): A real use: twenty-three notebooks, five to a page. The range under the table and the current number follow the page, and the links keep real hrefs for people who open them in a new tab.
- [Demo](../original/src/docs/examples/pagination/50-demo.tsx): Official `pagination-demo`, part for part. Only the hrefs differ: a bare `#` would send the docs router home, so each link points at an in-page anchor. The current page is a block of highlighter; the others wear it when pointed at.

## Accessibility

- A `nav` landmark labeled "pagination" holding a list of links. The current page has `aria-current="page"`; it is also bold-on-highlighter, so it does not rely on color.
- Previous and Next carry `aria-label`s that name their destination, so they read the same when the word is hidden on a phone. Give number links an accessible name of their own when the bare number is ambiguous (`aria-label="Page 3"`).
- A disabled link is `aria-disabled`, removed from the tab order and drawn as the dashed alternative; its click is prevented and your `onClick` is not called.
- Each link is at least 36 px square (32 compact, 28 calm), a tab stop with the theme's drawn blue focus ring. Being plain anchors, they work without JavaScript and with any router.

Related: [button](button.md), [breadcrumb](breadcrumb.md), [tabs](tabs.md), [table](table.md). [All components](INDEX.md)

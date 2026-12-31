# Breadcrumb

The path to the page you are on, written in a notebook: names between pencil slashes, links that wear the highlighter when pointed at, and the current page underlined twice in blue felt. Swap the slash for a chevron or any node, and fold the middle of a long path into a dropdown.

![Breadcrumb examples](../screens/components/breadcrumb.jpg)

## Must know

- **Set:** `BreadcrumbPage` for the current page, `asChild` on links
- **Keep:** The current page is underlined twice in blue felt; separators are pencil slashes.

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/components">Components</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Files, docs, nested settings, any screen three levels deep.
- **Not for:** Flat apps, or phones where a back button does the job.
- **Goes with:** sidebar, page, dropdown-menu

## How it behaves

- Hover puts highlighter behind the word. The current page has a double blue underline.
- The "..." step opens a small menu of the hidden levels.

![Hover](../screens/interactions/breadcrumb-hover.jpg)

Source: [`original/src/components/ui/breadcrumb.tsx`](../original/src/components/ui/breadcrumb.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/breadcrumb.json`

## Props

**`Breadcrumb`** The `nav` landmark, labeled "breadcrumb".

**`BreadcrumbList`** The ordered list (`ol`). It wraps onto several lines when the path is long.

**`BreadcrumbItem`** One crumb (`li`).

**`BreadcrumbLink`** A link on the path (an `a`, or your router link with `asChild`). Pointed at or keyboard-focused it wears the highlighter.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `asChild` | `boolean` | `false` | Render your element (Next's Link, a router NavLink). |

**`BreadcrumbPage`** The page you are on: bold, `aria-current="page"`, underlined twice in blue felt (one pencil line in calm density). The underline is the only drawing in a breadcrumb; it becomes an ink host once it is measured.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(). |

**`BreadcrumbSeparator`** The mark between two crumbs (`li`, hidden from assistive technology). A hand-drawn slash by default; pass any node (an Icon chevron, a dot) as children.

**`BreadcrumbEllipsis`** Three pencil dots for the crumbs left out, with a screen-reader label. Put it in a DropdownMenuTrigger to open the hidden ones: give the trigger an `aria-label` (the ellipsis itself is aria-hidden) and keep the box at `size-6` (24 px) or more so it is easy to hit.

## Examples to copy

- [Default](../original/src/docs/examples/breadcrumb/01-default.tsx): Home, Components, and the page you are on. Point at Components: links wear the highlighter. The current page is bold and underlined twice in blue felt.
- [Folded path with a menu](../original/src/docs/examples/breadcrumb/02-ellipsis-menu.tsx): The middle of a long path folded into an ellipsis that opens a dropdown of the hidden crumbs (the ellipsis is the trigger, so it is a real button with a name).
- [Separators](../original/src/docs/examples/breadcrumb/03-separators.tsx): A pencil slash is the default. Children replace it: a drawn chevron, an arrow, a dot. Links can also be your router's element with asChild.
- [File path (composed)](../original/src/docs/examples/breadcrumb/04-file-path.tsx): A real use: the crumbs are the folders you have opened. Click one to go back up; when the path is longer than four names the middle folds into an ellipsis whose menu takes you there too.
- [A crumb that opens a menu](../original/src/docs/examples/breadcrumb/50-dropdown.tsx): Any crumb can be a DropdownMenuTrigger: here the middle name is a button with a little chevron, and its menu lists the sibling pages. It wears the highlighter while it is open, like a link does when you point at it.
- [Collapsed, with no menu](../original/src/docs/examples/breadcrumb/51-collapsed.tsx): The shadcn demo of BreadcrumbEllipsis: three pencil dots stand in for the middle of a long path. On its own it is only decoration, hidden from screen readers; wrapped in a link or button it needs an aria-label, and then it can lead to the full list.
- [With your router](../original/src/docs/examples/breadcrumb/52-router-link.tsx): BreadcrumbLink asChild hands the highlighter, spacing and focus ring to whatever element you give it. Here that is a Link that changes the path without loading a page (a stand-in for next/link, React Router or TanStack Router); the trail is built from the path.
- [Responsive: menu or drawer](../original/src/docs/examples/breadcrumb/53-responsive.tsx): A deep path keeps its first and last two crumbs and folds the rest. The fold opens a dropdown on a wide screen and a drawer on a phone, from one component: the query is read with useSyncExternalStore, so the server renders the wide version and a phone swaps after hydration.

## Accessibility

- Landmark and list semantics as in the WAI-ARIA breadcrumb pattern: `nav` labeled "breadcrumb" holding an ordered list; the current page carries `aria-current="page"` (and, as upstream, `role="link"` with `aria-disabled` since it goes nowhere).
- Separators and the ellipsis glyph are hidden from assistive technology; the ellipsis keeps an `sr-only` "More", and the button you wrap it in needs its own name ("Toggle menu").
- The underline and the highlighter are decoration with no pointer events and never move the text. Links keep the theme's focus ring; the current page is bold and underlined, so it does not depend on color.

Related: [pagination](pagination.md), [navigation-menu](navigation-menu.md), [dropdown-menu](dropdown-menu.md), [tabs](tabs.md). [All components](INDEX.md)

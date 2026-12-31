# Direction

Tells every Radix part, every drawing and every logical property which way the page reads. One provider at the root of a right-to-left page (or on an island inside a left-to-right one) turns arrow keys, sub-menus, slider edges, tab shoulders and hand-drawn strokes round together.

![Direction examples](../screens/components/direction.jpg)

## Must know

- **Set:** `dir="rtl"`
- **Watch:** Use `ps-`, `pe-`, `start-`, `end-` classes
- **Keep:** Arrows, tails, tab shoulders and pen strokes all turn round.

```tsx
import { DirectionProvider, useDirection } from "@/components/ui/direction"

export function Root({ children }: { children: React.ReactNode }) {
  return <DirectionProvider direction="rtl">{children}</DirectionProvider>
}

function useForwardKey() {
  const dir = useDirection()
  return dir === "rtl" ? "ArrowLeft" : "ArrowRight"
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Arabic, Hebrew and other right-to-left screens.
- **Not for:** Mirroring single items by hand.
- **Goes with:** every component

## How it behaves

- Switching to right to left flips the slider's filled side, the menu and its shortcut keys, the arrows in pagination, and the order of tabs and table columns.

Source: [`original/src/components/ui/direction.tsx`](../original/src/components/ui/direction.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/direction.json`

## Props

**`DirectionProvider`** Sets the direction for Radix, the ink engine and the DOM. It renders a layout-neutral wrapper (`display: contents`) that carries `dir`; portalled content (popovers, dialogs, sheets, tooltips, menus) leaves the wrapper, so it is handed the direction through the ink scope and carries `dir` itself.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `direction` | `"ltr" \| "rtl"` |  | The reading direction. Leave it out to follow the page: the nearest `dir` above the provider, else `<html dir>`, read after mount and whenever it changes (the first render is `ltr` on the server and in hydration). |
| `dir` | `"ltr" \| "rtl"` |  | Upstream shadcn's prop name for `direction`. `direction` wins when both are given. |
| `asChild` | `boolean` | `false` | Put `dir` on your own single child (a `main`, a `section`) instead of the wrapper element. |
| `className` | `string` | `"contents"` | The wrapper is `contents`; give it a display utility (`grid`, `flex`) to make it a real box. |

**`useDirection`** `useDirection(localDir?)` returns the direction of the nearest provider, `"ltr"` without one. It is Radix's own hook, so it stays in step with the keys and thumbs of every Radix part. A `localDir` wins, the way a `dir` prop does on a Radix root.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `localDir` | `"ltr" \| "rtl"` |  | A direction that overrides the context, typically a prop of your own component. |

## Examples to copy

- [Reading direction](../original/src/docs/examples/direction/01-reading-direction.tsx): One provider, one prop. Flip it and the Radix keys, the slider's start edge, the tab shoulders and the words all turn round together. Click a tab and press the arrow keys before and after.
- [Arabic: notebook](../original/src/docs/examples/direction/02-arabic-notebook.tsx): Tabs, a menu with a sub-menu, a slider and a table, in Arabic. Tab and arrow keys run right to left, the sub-menu opens with ArrowLeft, the slider starts at its right edge, the table columns read from the right.
- [Hebrew: pages](../original/src/docs/examples/direction/03-hebrew-pages.tsx): A breadcrumb, a carousel and a pager, in Hebrew. The separators and arrows are the same drawings as in English: direction glyphs flip themselves, so the first slide sits at the right and ArrowLeft moves on to the next.
- [Arabic: sidebar](../original/src/docs/examples/direction/04-arabic-sidebar.tsx): The pad hangs on the right, where a right-to-left page keeps its margin: side=\"right\" is a physical side, so you choose it. The clip, the highlighter, the bracket, the panel icon and the sheet on a phone all follow.
- [useDirection and islands](../original/src/docs/examples/direction/05-use-direction.tsx): Your own widgets can read the direction too. This pager decides which arrow key goes forward from useDirection(), and its arrow drawings flip themselves. The English block is a left-to-right island inside the Hebrew page: it has its own provider, and its popover opens left to right.

## Accessibility

- Radix reads its direction from this provider only, never from the `dir` attribute. Without it, Tabs, Menubar, Radio Group, Toggle Group, Navigation Menu and the menus keep their left-to-right arrow keys on a right-to-left page, a Scroll Area keeps its scrollbar on the wrong side and a Slider starts at the wrong edge. With it, ArrowLeft moves to the next tab, opens a sub-menu towards the left, and so on.
- The wrapper carries `dir`, so the browser lays out bidirectional text, punctuation and inline order correctly; `lang` is yours to set on the wrapper or the page (`<DirectionProvider direction="rtl" lang="ar">`) so screen readers pick the right voice.
- Direction glyphs (chevrons, arrows, panel, log-in and log-out, undo and redo, send, list and menu icons) flip themselves in a right-to-left context; icons that do not depend on reading order (check, plus, clock, media controls) stay as drawn.
- The drawn layer is aria-hidden and decorative; mirroring it never changes what a screen reader announces.
- Two engines behind Looseleaf parts take the direction as an option of their own and do not read the provider yet: give a Carousel `opts={{ direction: "rtl" }}` (Embla) and a Calendar `dir="rtl"` (react-day-picker); a Sonner Toaster follows `<html dir>` or takes its own `dir`. The Direction examples do it.
- Kevin Sans covers Latin only. Arabic and Hebrew text falls back to the system font for each missing glyph, which is correct and readable but not hand-lettered; ship an Arabic or Hebrew face in `--font-hand` for a matching look.

Related: [tabs](tabs.md), [dropdown-menu](dropdown-menu.md), [slider](slider.md), [carousel](carousel.md), [sidebar](sidebar.md), [table](table.md), [icon](icon.md). [All components](INDEX.md)

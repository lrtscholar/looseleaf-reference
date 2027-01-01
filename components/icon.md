# Icon

Every glyph in Looseleaf is a hand-drawn felt-tip icon, redrawn at each size so a 16 px chevron is a chevron and not a shrunken 24 px one. It takes lucide names, so a shadcn snippet keeps working.

![Icon examples](../screens/components/icon.jpg)

## Must know

- **Set:** `name` (lucide names), `size`, `label`; `tone="doodle"` adds the color, if the icon has an accent (house, utensils and some others have none)
- **Watch:** 160 names and 21 in extras (those are not in the type `IconName`: type your own lists as `string`): [NAMES](../kit/art/NAMES.md). A wrong one compiles and draws a boxed `?`. Inside buttons and toggles it is 16 px unless it has a `size-` class
- **Keep:** Drawn again at each size. The doodle tone adds one flat fill, slightly off register.

```tsx
import { Icon } from "@/components/ui/icon"

export function Example() {
  return (
    <button className="inline-flex items-center gap-2">
      <Icon name="trash" />
      Delete
    </button>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Every interface glyph; it takes lucide names.
- **Not for:** Mixing in other icon sets; scaling with CSS transforms.
- **Goes with:** button, input-group, item, sidebar

Source: [`original/src/components/ui/icon.tsx`](../original/src/components/ui/icon.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/icon.json`

## Props

**`Icon`** An intrinsic ink svg: no measuring, fully server-rendered, currentColor ink.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` (required) | `IconName \| string` |  | A lucide 1.x name (`chevron-down`), an older one (`trash-2`, `alert-triangle`, `Loader2`) or a PascalCase export (`ChevronDownIcon`). Unknown names draw a boxed question mark. |
| `size` | `number` | `16, or the `size-N` class` | Pixels. Picks the drawing: 12 and below `micro` (when the icon has one), 14 to 19 the 16 px redraw, 20 to 40 the 24 px master, 41 and up the master plus its extras. Without it the tier follows a `size-N` class (or, inside a `xs` / `icon-xs` Button, the 12 px tier the Button hands down), so the shadcn `[&_svg:not([class*=size-])]:size-4` rule and an explicit `size-6` both pick the right drawing. |
| `tone` | `"ui" \| "doodle"` | `"ui"` | `ui` is ink only. `doodle` also shows the icon's accent wash (a highlighter behind the warning triangle, a pink head on the user). |
| `accent` | `Accent \| "hi" \| "kraft"` |  | Color of the wash in doodle tone; defaults to the icon's own. |
| `seed` | `string \| number` |  | The hand: the same icon with another seed is drawn a little differently. Default: the icon name, so identical icons match. |
| `label` | `string` |  | Accessible name. Without it the icon is decorative (`aria-hidden`); with it, `role="img"` and `aria-label`. |
| `weight` | `number` | `1.12 (ui tone, up to 20 px), else 1` | Pen weight multiplier. Small ui icons are drawn a hair heavier than the engine's floor so they hold their own beside a bold Kevin Sans label; pass `weight={1}` for the plain pen. |
| `flip` | `boolean \| "x" \| "y"` |  | Mirror an icon whose art is marked symmetric. Direction glyphs (chevrons, arrows, panel toggles) flip themselves in RTL through `rtl:-scale-x-100`; nothing with a baked flourish is ever mirrored. |

## Examples to copy

- [Default](../original/src/docs/examples/icon/01-default.tsx): Sixteen pixels, ink in the current text color. Names are lucide's, so a shadcn snippet keeps working.
- [Redrawn, not scaled](../original/src/docs/examples/icon/02-sizes.tsx): Each size is its own drawing: 12 px is one confident stroke, 16 px is heavier and simpler than 24, 48 px gets its extras.
- [UI and doodle tone](../original/src/docs/examples/icon/03-tones.tsx): In UI tone an icon is ink only. In doodle tone its accent wash shows, and `accent` picks another color.
- [In real UI](../original/src/docs/examples/icon/04-in-context.tsx): Status rows and three real buttons (an icon with a label, an icon on its own, a label with a chevron): color comes from the parent, size from the usual `size-N` classes, and inside a Button the icon takes the button's own size.
- [Every icon drawn so far](../original/src/docs/examples/icon/05-gallery.tsx): The gallery grows by itself as icon batches land. Names are the lucide ids; hover-free, so it doubles as a search list.

## Accessibility

- Decorative by default: `aria-hidden="true"` and `focusable="false"`. Pass `label` when the icon is the only content of a control, or name the control instead.
- Ink is `currentColor`, so text color utilities and forced-colors mode work; icons are kept in forced-colors mode.
- Status icons differ by silhouette, not only by color: a triangle warns, an octagon stops, a ring informs, an arc waits.

Related: [doodle](doodle.md), [sticker](sticker.md), [button](button.md). [All components](INDEX.md)

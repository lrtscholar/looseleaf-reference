# Tabs

Index-divider tabs: the active one is lifted and filled with highlighter, and the pencil baseline breaks under it. Also a hairline `line` style with a blue felt underline, and vertical binder tabs. Radix behavior and roving focus are untouched.

![Tabs examples](../screens/components/tabs.jpg)

## Must know

- **Set:** `defaultValue`; `variant="line"` on the list
- **Watch:** Tab and page are one sheet: put the list right above a Card, or use `line` when the content is several cards on the desk
- **Keep:** The active divider is lifted and yellow, and the pencil baseline breaks under it. `line` gives a blue felt underline; vertical gives binder tabs.

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Example() {
  return (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Make changes to your account here.</TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
    </Tabs>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Two to five views of the same thing.
- **Not for:** Steps in order; app navigation.
- **Goes with:** card, page, badge

## How it behaves

- **The baseline breaks.** A pencil line runs under all tabs and stops under the open one, so the open tab joins the page below it. Closed tabs are thin gray outlines and the open tab has a heavier dark outline with yellow fill and stands about 3 px taller.
- **Hover a closed tab**: it fills with pale yellow (150 ms). It does not rise and its outline stays gray.
- **Click**: the yellow tab pops in (scale .9 and -3deg to straight, 180 ms), the old one drops its fill in 90 ms, the panel fades in over 150 ms.
- **Disabled tab**: gray text, no reaction.

Checklist flourish on the home page: ticking an item fills the box with terracotta, draws the tick, **strikes the text through in red pencil**, turns the text gray and updates "2 of 4 done", all from one click. The tick's tail pokes out of the box.

![Tabs and checklist](../screens/interactions/tabs-checklist.jpg)

Drawn states: rest, hover, checked, focus, disabled. They switch by CSS, so never rebuild them with background colors.

Timings used: hover 120 ms, fade 150 ms, sheet 300 ms.

Source: [`original/src/components/ui/tabs.tsx`](../original/src/components/ui/tabs.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/tabs.json`

## Props

**`Tabs`** The Radix Tabs root. Vertical tabs lay the list and the panel side by side.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue / onValueChange` | `string / string / (value: string) => void` |  | Controlled and uncontrolled state. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Vertical draws binder tabs on a spine and moves with ArrowUp / ArrowDown. |
| `activationMode` | `"automatic" \| "manual"` | `"automatic"` | Automatic opens a tab as focus reaches it; manual waits for Enter or Space. |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction; the arrows and the drawings follow it. |

**`TabsList`** The `role="tablist"` row (or column). `tabsListVariants` is exported for consumers that style their own list.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"default" \| "line"` | `"default"` | `default` = paper index tabs; `line` = hairline with the active tab underlined in blue felt. |

**`TabsTrigger`** A tab (Radix Trigger, a button). It hosts its own drawing: sketch and baseline at rest, felt outline on hover, highlighter fill when active, a blue ring on keyboard focus.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | Ties the tab to its TabsContent. |
| `disabled` | `boolean` | `false` | Dashed pencil sketch, skipped by the arrow keys. |
| `seed` | `string \| number` |  | Pins the hand. Default: derived from useId(). |

**`TabsContent`** The panel (`role="tabpanel"`, focusable with Tab). It fades in when its tab opens.

## Examples to copy

- [Account and password](../original/src/docs/examples/tabs/01-account.tsx): Index-divider tabs: the active one is lifted and filled with highlighter, and the pencil baseline breaks under it. Arrow keys move between tabs, Home and End jump to the ends.
- [Line tabs with icons](../original/src/docs/examples/tabs/02-line-icons.tsx): `variant=\"line\"` is a hairline with the active tab underlined in blue felt, wiped in from the reading side. Icons sit at 16 px in the same weight as the label; a disabled tab is skipped by the arrow keys.
- [Binder tabs](../original/src/docs/examples/tabs/03-vertical.tsx): `orientation=\"vertical\"`: tabs down a spine like binder dividers, the active one filled and open towards its page. ArrowUp and ArrowDown move between them.
- [Controlled, manual activation](../original/src/docs/examples/tabs/04-controlled.tsx): `value` and `onValueChange` drive the tabs from outside; `activationMode=\"manual\"` moves focus with the arrow keys and only opens a tab on Enter or Space, which suits panels that are slow to load.
- [Demo](../original/src/docs/examples/tabs/50-demo.tsx): Official `tabs-demo`: Account and Password tabs, each holding a Card with a small form. The tabs are index dividers standing on a pencil baseline; the active one is lifted and filled with highlighter. Arrow keys move between tabs, Home and End jump to the first and last.

## Accessibility

- Radix roles and keys: tablist, tab (aria-selected, aria-controls) and tabpanel (aria-labelledby). Left/Right (Up/Down when vertical, mirrored in RTL) move between tabs and, in automatic mode, open them; Home and End jump to the first and last; Tab goes on into the panel.
- The drawn tab, baseline and underline are aria-hidden and pointer-events: none; the tab keeps a 36 px hit box (32 compact, 28 calm).
- The active tab is told apart by fill and outline, not by hue alone. Inactive text is 4.6:1 on paper, active text 14:1.
- Keyboard focus draws a blue felt ring around the tab. Windows high contrast replaces the drawing with a real outline. Reduced motion turns the lift and the underline wipe into instant changes.
- The tab list keeps its shape in right-to-left layouts: the vertical spine moves to the other side and the drawings mirror.

Related: [accordion](accordion.md), [card](card.md), [scroll-area](scroll-area.md), [navigation-menu](navigation-menu.md). [All components](INDEX.md)

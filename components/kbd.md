# Kbd

A keyboard key, drawn in pencil as a little keycap with a shaded thickness that presses flat under your finger. Used inline, in groups, in tooltips and in menus.

![Kbd examples](../screens/components/kbd.jpg)

## Must know

- **Set:** Children are the key
- **Watch:** Hide on touch
- **Keep:** The drawn keycap presses flat when the real key is down.

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <p>
        Press <Kbd>Esc</Kbd> to close.
      </p>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>K</Kbd>
      </KbdGroup>
    </div>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Shortcuts in menus, tooltips and help.
- **Not for:** Phones; decoration.
- **Goes with:** tooltip, command, dropdown-menu

## How it behaves

- Keys are drawn with a thicker bottom side, like real key caps.
- **They press down when you press the real key.** The cap sinks 1.6 px onto its base while the key is held. This is wired up per example (`data-pressed`), not automatic: the shortcut sheet example does not do it.

![Keys](../screens/interactions/kbd-press.jpg)

Timings used: press 90 ms.

Source: [`original/src/components/ui/kbd.tsx`](../original/src/components/ui/kbd.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/kbd.json`

## Props

**`Kbd`** A <kbd> element with a pencil keycap behind its label. (Unlike shadcn's it is not pointer-events-none, so that pressing it can sink the cap.) The label is real text in the hand font; the drawing is measured from the element and uses the text color, so it is graphite on paper and takes its color from whatever it sits in. While the pointer is down on it, or while you set data-pressed, the thickness disappears and the cap sinks onto its base.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `data-pressed` | `boolean` |  | Draw the key as held down. Set it from your own key handlers to show what the user is pressing. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same keycap, also across remounts. Default: derived from useId(). |

**`KbdGroup`** An inline group of keys with a small gap, for a shortcut such as Ctrl + K. Like upstream it is a <kbd> containing <kbd>s, which is how HTML says "this key combination".

## Examples to copy

- [Keys and shortcuts](../original/src/docs/examples/kbd/01-keys-and-groups.tsx): Single keys inline, and KbdGroup for a combination. Each key is its own drawing, so no two caps are the same.
- [Press the keys](../original/src/docs/examples/kbd/02-press-the-keys.tsx): data-pressed shows a key as held. Type on your keyboard: the caps you press sink onto their base (or press and hold one with the pointer).
- [A shortcut sheet](../original/src/docs/examples/kbd/03-shortcut-sheet.tsx): Kbd next to the things it triggers: a search field that says how to reach it, and a cheat sheet in a card. The muted keys stay quiet; the words next to them do the talking.
- [Modifier keys](../original/src/docs/examples/kbd/50-modifiers.tsx): shadcn's `kbd-demo`: a KbdGroup of the four Mac modifiers, and a Ctrl + B written with a plain `+` between two keys. Each cap is drawn on its own, so no two are quite alike.
- [In a tooltip](../original/src/docs/examples/kbd/51-tooltip.tsx): shadcn's `kbd-tooltip`: hover or focus a button to see its shortcut written on the tip. Inside a tooltip the keycaps take the tip's own ink. Radix wants a `TooltipProvider` above every tooltip (shadcn's docs site has one at the root), so the example brings its own.
- [In an input group](../original/src/docs/examples/kbd/52-input-group.tsx): shadcn's `kbd-input-group`: a search box with the shortcut that focuses it written at the end. Two keycaps in one inline-end addon.
- [In a button](../original/src/docs/examples/kbd/53-button.tsx): shadcn's `kbd-button`: a keycap at the end of a button's label. The button takes a little less padding on that side (`pe-2`) so the cap sits close to the edge.
- [Group in a sentence](../original/src/docs/examples/kbd/54-group.tsx): shadcn's `kbd-group`: a KbdGroup sits inline in running text. Each Kbd here holds a whole chord (\"Ctrl + B\") as one cap; compare with the separate keys in the first example.

## Accessibility

- Kbd is the semantic <kbd> element: screen readers read the text as it is written. Write words for modifier keys when the symbol would be read unhelpfully ("Ctrl" rather than an icon), or give an icon-only key an Icon with a label (aria-label is not allowed on a bare <kbd>).
- Decorative by nature: it is not focusable and has no role. The press animation is pointer feedback only; nothing depends on it.
- Muted graphite on paper is 8.9:1. Inside a Tooltip or a menu the label and the drawing take that surface's text color.
- Calm density draws a plain pencil box without the thickness; reduced motion removes the press transition.

Related: [tooltip](tooltip.md), [command](command.md), [dropdown-menu](dropdown-menu.md), [badge](badge.md). [All components](INDEX.md)

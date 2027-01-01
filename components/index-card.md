# Index card

A 3 x 5 card of cream stock with a red header rule and blue lines every 30 px. Header, body and footer parts lay out on the printed rules; the card can have its rod hole punched at the foot, a colored flag stuck over its edge, and a pile of cards behind it.

![Index card examples](../screens/components/index-card.jpg)

## Must know

- **Set:** `flag="sky"`, `stack={2}`, `hole`
- **Watch:** At most 28rem wide. Title is a div. Tall like a real card, so for rows in a list use `<Card stock="index-card">`. Lines are 30 px apart: for rows with checkboxes use `<Card stock="index-card">`. A flag needs 16 px of room beside it
- **Keep:** A colored flag tab stuck over the right edge marks the category, a rod hole is punched at the foot, more cards peek out behind, and a serial number sits in the footer. Set `flag` by category, so color becomes a filing system.

```tsx
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card"

<IndexCard hole flag="tomato" stack={2}>
  <IndexCardHeader><IndexCardTitle>Sources</IndexCardTitle></IndexCardHeader>
  <IndexCardContent>sketchbook, dip pen, ink</IndexCardContent>
  <IndexCardFooter><span>filed under P</span><span>12</span></IndexCardFooter>
</IndexCard>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Lists of notes, recipes, contacts, tasks, flashcards, API resources.
- **Not for:** Long text; tables.
- **Goes with:** bookmark, tape, polaroid, flip-card

## How it behaves

- **Colored flag at the far edge.** A translucent plastic flag straddles the right edge, 58 px down and 42 px tall: 9 px on the card, 15 px sticking out, with a shallow pointed end. The part over the paper is lighter than the part over the desk, and there is a faint fold line exactly at the card edge plus a white glint on top. That two-tone is what makes it look stuck on.
- **A set uses one color per card**: on the home page tomato, sky, grass, grape for cards "1 of 4" to "4 of 4". Everything else about the cards is the same, so the flag is the only identifier.
- **Pile behind** (`stack`): thin edges of one to three more cards show at the foot and the far edge, each slightly off.
- **Rules**: one red rule under the title, blue rules every 30 px, and the red line has a pen lift where the hand paused. Body text sits on the blue lines.
- **Footer**: small gray filing marks at both ends ("drop-in registry", "1 of 4").
- **Rod hole** (`hole`): a punched hole at the bottom center through which the desk shows.
- **Interaction**: none of its own. The card does not lift on hover. Controls inside keep their own states.

Use in apps: settings groups, category cards, flashcards, contacts. Let flag color carry the category and always repeat it in text.

![Flags](../screens/interactions/index-card-flags.jpg)

Source: [`original/src/components/ui/index-card.tsx`](../original/src/components/ui/index-card.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/index-card.json`

## Props

**`IndexCard`** A Paper (`index-card` stock, `index` rules) as a flex column, at most 28 rem wide and at least 14 rem tall. It takes every Paper prop except `stock` and `rules`. Body text is 17 px on a 30 px line so it sits on the lines.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `hole` | `boolean` | `false` | Punch the rod hole at the bottom center, in the band under the last blue line; the desk shows through it. |
| `flag` | `Accent \| false` | `false` | A translucent plastic flag stuck over the end edge (tomato, tangerine, lemon, grass, teal, sky, grape, bubblegum). It mirrors in RTL. |
| `stack` | `0 \| 1 \| 2 \| 3` | `0` | Cards visible behind this one, at its foot and far edge. |
| `as / tape / fastener / tilt / seed` | `Paper props` |  | As on any sheet. A card turns less than a page (under 0.25 degrees). |

**`IndexCardHeader`** The zone above the red line: 49 px high (the first line box of the grid, the rule is printed 9 px above its foot), its children sit on the line.

**`IndexCardTitle`** The title in the script font, 26 px, leading none. It is one line, sitting on the red rule: a longer title ends in an ellipsis rather than climbing out of the card (the whole text is still in the DOM for screen readers).

**`IndexCardContent`** The body: starts where the header ends and grows; text on a 30 px line height sits on the blue lines, 2 to 3 px above each.

**`IndexCardFooter`** A row at the foot (a number, a filing mark), 14 px muted, on a 30 px line: it sits on a blue rule like the body text. The card keeps its foot on that grid when its height is 104 + 30n px (`min-h-56` is 224); with another `min-h-*` the footer may cross a rule.

## Examples to copy

- [An index card](../original/src/docs/examples/index-card/01-default.tsx): A red header rule, blue lines every 30 px, and text that sits on them. The title goes above the red line; the footer at the foot.
- [Rod hole, flag, pile](../original/src/docs/examples/index-card/02-hole-flag-stack.tsx): The details of a card that lived in a card box: a hole punched for the rod, a flag stuck over the edge, more cards behind it.
- [Taped, clipped, stacked](../original/src/docs/examples/index-card/03-taped-and-clipped.tsx): Paper's tape and fasteners work on a card as on any sheet. Cards turn under a quarter of a degree, so the printed lines stay level under the text.
- [Flashcards](../original/src/docs/examples/index-card/04-flashcards.tsx): A real use: a pile of flashcards. Press a button to flip the top card between the question and the answer; the pile behind it shows how many are left.

## Accessibility

- An index card is a plain `div`; use `as="article"` or `role="group"` with a label when it means more. The hole, flag and pile are aria-hidden decoration; put anything a flag stands for into text.
- Body ink is 14:1 on the card; the muted footer 8:1. The printed rules and the red header line are decoration and mirror for right-to-left text.
- The tilt is zero in calm density; Windows high contrast replaces the drawing with a plain outline.

Related: [card](card.md), [paper](paper.md), [sticky-note](sticky-note.md), [notebook](notebook.md). [All components](INDEX.md)

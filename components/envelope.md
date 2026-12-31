# Envelope

An envelope on the desk with a stamp, a postmark and address lines. It opens: the flap, which belongs to the back panel, stands up behind, and a letter slides out from between the panels, the front panel hiding its foot. Built on Collapsible, so it has a real trigger, `aria-expanded`, and content that is not in the page until it is out.

![Envelope examples](../screens/components/envelope.jpg)

## Must know

- **Set:** `open`, `onOpenChange`, `stamp`, `airmail`
- **Watch:** At most 24rem wide
- **Keep:** The flap stands up behind, the letter slides out from between the panels. Closed means unread. The airmail edge is striped red and blue.

```tsx
import { Envelope, EnvelopeAddress, EnvelopeFront, EnvelopeLetter, EnvelopeSender, EnvelopeTrigger } from "@/components/ui/envelope"

<Envelope>
  <EnvelopeFront>
    <EnvelopeSender>The Stationer</EnvelopeSender>
    <EnvelopeAddress><p>Ada Lovelace</p><p>Paris</p></EnvelopeAddress>
    <EnvelopeTrigger>Read the letter from The Stationer</EnvelopeTrigger>
  </EnvelopeFront>
  {/* after the front in the source, behind it on the page: focus goes trigger, then letter */}
  <EnvelopeLetter>
    <p className="font-script text-2xl">Dear Ada,</p>
    <p>the flap is up and the letter comes out.</p>
  </EnvelopeLetter>
</Envelope>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Invitations, newsletters, a message or gift reveal, unread letters.
- **Not for:** Ordinary list rows in bulk.
- **Goes with:** stamp, page, confetti, sticker

## How it behaves

- **Rest**: address written on ruled lines, a perforated stamp with a wavy postmark, faint white fold lines showing through the paper.
- **Hover**: the flap lifts a few pixels, as if you ran a finger under it. This is the only hint that it opens.
- **Click**: the flap swings up behind, and the letter rises out of the pocket until its greeting shows. The envelope takes more room on the page as it opens (300 ms settle), so leave space above it.
- The letter is a different, whiter paper than the kraft envelope, and it stays tucked behind the front so its lower half is hidden.
- One variant opens on hover alone; keep that for decoration, since touch users never see it.

![Hover and open](../screens/interactions/envelope-hover.jpg)

![Opening](../screens/interactions/envelope-open.jpg)

Drawn states: rest, hover, open. They switch by CSS, so never rebuild them with background colors.

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/envelope.tsx`](../original/src/components/ui/envelope.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/envelope.json`

## Props

**`Envelope`** The outer element (`w-full max-w-sm`, a container for its own measurements) around the body (`aspect-[8/5]`), whose drawing is the back panel: a sheet with the flap that lifts a sliver on hover and stands up when open. When open the envelope makes room above itself for the flap and the letter.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `stock` | `StockName` | `"kraft"` | What it is made of: kraft (manila), paper, index-card, a sticky stock ... |
| `stamp` | `Accent \| false` | `"tomato"` | The postage stamp in the top corner (perforated, with a little picture), in a stationery color, or none. It sits at the end corner and mirrors in RTL. |
| `postmark` | `boolean` | `true` | Two rings and wavy cancellation lines over the stamp (only with a stamp). |
| `airmail` | `boolean` | `false` | A border of slanted red and blue stripes. |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` |  | As Collapsible: controlled or not. |
| `disabled` | `boolean` | `false` | Sealed: the trigger is disabled (as Collapsible's `disabled`) and hovering opens nothing. |
| `openOnHover` | `boolean` | `false` | Also open while a mouse is over it and close when it leaves (unless it was opened by a click). Touch never opens it on hover. |
| `tilt / seed / size` | `boolean \| number / string \| number / [w, h]` |  | A seeded turn under 1.1 degrees (front and back turn together); pins the hand; the box in px for server-rendered drawings. |

**`EnvelopeLetter`** The letter: a Paper (paper stock by default) absolutely placed between the panels. It is not in the page while the envelope is closed; when it opens it slides up (and fades in), rising about a third of the envelope's height above its top edge. Only that upper part shows; the front panel hides the rest.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `stock` | `StockName` | `"paper"` | The letter's paper. |

**`EnvelopeFront`** The front panel, in front of the letter: the paper, the seams of the bottom flap, the stamp and postmark. Put `EnvelopeAddress`, `EnvelopeSender` and `EnvelopeTrigger` in it, and put it BEFORE `EnvelopeLetter` in the source: z-index (front 20, letter 10) decides what is on top, source order decides the tab order. Nothing inside the front can be clicked or selected, because the trigger covers it.

**`EnvelopeTrigger`** A button over the whole front (Collapsible.Trigger): `aria-expanded`, `aria-controls`, Space and Enter. Its content is its accessible name (default "Open the letter").

**`EnvelopeAddress`** The address block in the script font, 28 px rows on pencil rules, at most 62% of the width, sitting in the lower part of the front.

**`EnvelopeSender`** The return address, small, at the start corner of the top.

## Examples to copy

- [An envelope](../original/src/docs/examples/envelope/01-default.tsx): Press it, or Tab to it and press Space: the flap stands up behind and the letter slides out. Hover lifts the flap a sliver.
- [Manila, white, airmail](../original/src/docs/examples/envelope/02-stocks-and-airmail.tsx): Kraft (the default), white paper with a sky-blue stamp, and an airmail envelope with its striped border. Each stamp is perforated; each has a postmark over it.
- [Opens when you look](../original/src/docs/examples/envelope/03-open-on-hover.tsx): `openOnHover` opens it under a mouse and closes it again on leaving, unless you clicked it open. On touch and keyboard the trigger works as always.
- [An inbox](../original/src/docs/examples/envelope/04-inbox.tsx): A real use: messages that arrive as envelopes. Opening one marks it read; only one is open at a time. State lives in your app; the envelope only shows it.

## Accessibility

- The trigger is a real button with `aria-expanded` and `aria-controls`, named by its content: make the name say what opening does ("Read the letter from Ada"). The letter is not rendered until it is open, so a screen reader never meets it twice. Open and closed are not carried by the drawing alone.
- Source order is tab order: put `EnvelopeFront` (with its trigger) before `EnvelopeLetter`, so that Tab from the trigger reaches a link or button inside the letter it just opened. The letter clips to its sheet and most of it sits behind the front: keep it to a few lines, a heading and a link, and put long messages on a page the letter links to. With `openOnHover`, a letter that holds keyboard focus stays open when the mouse leaves.
- Hover opening is a mouse nicety (`openOnHover`); touch and keyboard always use the trigger. The slide-in is skipped with reduced motion, and the flap simply appears.
- The paper, seams, stamp, postmark and flap are aria-hidden decoration. Ink on the kraft is 9:1, and so is the address; the postmark is decoration only. Windows high contrast replaces the drawing with outlines.

Related: [collapsible](collapsible.md), [paper](paper.md), [ticket](ticket.md), [card](card.md). [All components](INDEX.md)

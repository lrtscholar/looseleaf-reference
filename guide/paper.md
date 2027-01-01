# Paper: stocks, edges, rulings, and how sheets are held

![Every paper](../screens/boards/paper.jpg)

`Paper` is the base; `Card`, `Page`, `IndexCard`, `StickyNote`, `Receipt`, `Ticket`, `Napkin`, `Polaroid` and the rest are papers with a job. Reach for the named one first. Every one of them takes the props below.

```tsx
<Card stock="graph" tape="corner" tapeKind="washi-dots" />
<Paper stock="kraft" edge={{ top: "torn" }} size={[360, 220]} />
<IndexCard flag="sky" stack={2} hole fastener="clip" />
```

## How a sheet is made

From the bottom up: short umber shadow, stock color, tooth (baked relief lit from the upper left), a long soft cloud of unevenness, printed rules, and last a light from the upper left. The sheet is its own layer behind your content, turned by a fraction of a degree. Content stays level.

## Stocks

| Stock | Choose it for | Tooth | Edge | Rules | Shadow | Largest tilt |
|---|---|---|---|---|---|---|
| `paper` | The main sheet: page, dialog | cold | cut | none | paper | 0.6° |
| `card` | Default card, forms | cold | cut | none | card | 0.5° |
| `slip` | Menus, popovers, small notes | fine | cut | none | slip | 0.7° |
| `index-card` | Records, lists, settings groups | fine | cut | index | card | 0.5° |
| `graph` | Numbers, charts, planning, kanban columns | fine | cut | graph | paper | 0.5° |
| `dot-grid` | Canvas, examples, sketching | fine | cut | dots | paper | 0.5° |
| `check` | Orders, bookings, confirmations | fine | top: perf | ledger | check | 0.8° |
| `ledger` | Accounts, invoices | fine | cut | ledger | check | 0.5° |
| `pad` | Sidebars, lists you write on | fine | top: torn | pad | pad | 0.45° |
| `kraft` | Packaging: footers, folders, tickets, envelopes | kraft | cut | none | slip | 1° |
| `napkin` | Rough ideas, quick search, casual quotes | cold | crimp | none | paper | 1.2° |
| `sticky-yellow` | To do, tips, live notes | fine | cut | none | sticky | 1.6° |
| `sticky-green` | Done, go ahead | fine | cut | none | sticky | 1.6° |
| `sticky-orange` | Careful, waiting | fine | cut | none | sticky | 1.6° |
| `sticky-pink` | Urgent, errors in toasts | fine | cut | none | sticky | 1.6° |
| `sticky-blue` | Information, news | fine | cut | none | sticky | 1.6° |
| `photo` | Pictures and faces | fine | cut | window | card | 1.5° |
| `parchment` | Certificates, letters, history | cold | deckle | none | paper | 0.6° |
| `receipt` | Totals and references | none | top: zig, bottom: zig | none | slip | 0.9° |

Tooth: **cold** is rough watercolor grain (big sheets), **fine** is smooth card (small sheets, dense text), **kraft** has long fibers, **none** is till roll.

## Edges

`cut` (default, costs nothing), `torn`, `deckle`, `crimp`, `zig`, `perf`, `scallop`. Set all four or one side: `edge={{ top: "torn" }}`. A drawn edge is an SVG, so use it for a few sheets per screen, and pass `size` when you render on a server.

| Edge | Reads as |
|---|---|
| torn top | taken from a pad: phone drawers, sidebars, footers |
| zig, both ends | a receipt |
| perf | a stub or stamp |
| deckle | handmade, formal |
| crimp | napkin |
| scallop | label, sweet shop, children |

## Rulings

`none`, `ruled` (blue lines and a red margin), `ruled-hand`, `index`, `graph`, `dots`, `ledger`, `pad`, `window`. Use lines where someone would write: notes, lists, recipes, questions, a day's plan. Use plain paper under tables, charts and long forms.

## Words on the lines

![Headings, small print, wrapped rows, buttons and pictures, all on the lines](../screens/boards/lines.jpg)

Letters stand 2.5 px above the line, whatever their size, and tails cross it. That is what makes a sheet look written on and not printed over. Do not work it out by hand:

```tsx
<Paper rules="ruled" className="ps-14 pe-5 pb-5">   {/* ps-14 clears the red margin; no top padding, no leading */}
  <OnLines>                                        {/* @/components/extras/on-lines */}
    <h2 className="font-script text-3xl font-bold">Packing</h2>
    <p>Any size, any length. It wraps on to the next line.</p>
    <CheckRow checked={done} onCheckedChange={tick}>Boots</CheckRow>
    <p className="text-sm">Small print sits there too.</p>
  </OnLines>
</Paper>
```

| You have | Do |
|---|---|
| `Paper` or `Card` with `rules`, `ClipboardPaper` | `OnLines` around everything in it |
| `Notebook` | the same, and `className="pt-0"` on the notebook |
| `IndexCard` | keep `IndexCardHeader` (its title stands on the red line), then `OnLines` around the content **and** the footer. Or all of it in `OnLines`: the first heading takes the red line |
| A filled height, a footer at the bottom | `<OnLines className="flex flex-1 flex-col">` |
| Numbered steps | `<ol>` of `<li className="grid grid-cols-[2rem_1fr]"><b>1</b><p>…</p></li>`; the number stands on the first line of its step |
| A time or number out in the margin | `<span className="absolute end-full me-4 text-sm">8:15</span>` inside a `relative` row; it follows the row's line. There is room for five characters ("15:00"); a date such as "13 Aug" goes on a line of its own above |
| A label with a field, a form | plain paper is better. One field at the end of a list: put the row in `data-off-lines` |
| A heading that may wrap | up to `text-3xl`; larger ones take two lines each |
| Buttons, pictures, charts, badges | nothing: they keep their size, and the words after them find the next line |
| Something laid on top (a note, a flag) | `data-off-lines`, or position it absolutely |
| `Textarea ruled` | already right |
| A list with a line under each row, one line of words | `<div className="x-on-rule"><span>Monday</span><span>closed</span></div>`; on a `Table` with one-line rows `className="x-on-rules"`. The sidebar does it by itself |
| Rows of two lines or with buttons | the line is a divider there: center the row between the lines |
| Plain HTML | `class="paper ruled"`, `index` or `pad`, with [looseleaf-lite.js](plain-html.md): automatic. Rows: `class="rows on-rules"` |

- It follows the words: a longer text, another width, a font that loads late or a row that appears are laid again at once.
- Put words in an element (`p`, `li`, `span`), not loose beside a heading.
- Spacing between blocks is rounded to whole lines, so `mt-3` is one free line. A `CheckRow` or a row with `min-h-11` takes two lines, which is a good touch target, also with a small button at its end.
- `FlipCard` faces and centered words: give them `rules="none"`, or `OnLines` too.
- Look, then measure: `node tools/lines-check.mjs http://localhost:5173 [--before "click:text=Notes"]` names every row of words that is off, and by how much. `WIDTH=390` for a phone.

## Held by

| Prop | Values | Good for |
|---|---|---|
| `tape` | `corner`, `top`, `both` | cards, dialogs, photos |
| `tapeKind` | `masking`, `washi-dots`, `washi-stripes`, `washi-zigzag`, `washi-gingham`, `kraft`, `clear` | masking for work, washi for consumer |
| `fastener` | `pin`, `clip`, `staple`, `binder-clip` | pin: in progress (it hangs 20 px into the sheet at the middle: on a sticky with one or two lines use tape, or `pt-8`). clip: attached. binder clip: pads and sidebars |
| `fastenerTone` | `steel` or an accent | |

Leave 24 px of room above and beside a taped or clipped sheet, or its parent will cut the prop off. `overflow-hidden` on a parent does the same.

## Shadows

`hair` keycaps and chips, `slip` notes, `card`, `pad`, `check`, `paper` large sheets, `sticky` a lifted lower edge, `lift` popovers, `loose` stickers. Pick by how high the object lies. Two sheets at the same height share a shadow.

## Tilt

Seeded, between plus and minus the number in the table, never above 2°, and less on ruled paper because crooked lines read as mistakes. `tilt={false}` for dense screens, for full-width sheets, for anything under a table. Phones: leave tilt on for cards inset by at least 12 px, off for sheets that touch the edges.

## Desk

`<Desk objects={["clips", "pencil"]}>`: linen weave, slight mottling, a warm vignette. Objects: `coffee`, `pencil`, `clips`, `ruler`, `pins`. Only headings may stand on the desk itself.

## Outside React

The tiles are in [kit/textures](../kit/textures) and the tape, pins and clips in [kit/frames](../kit/frames).

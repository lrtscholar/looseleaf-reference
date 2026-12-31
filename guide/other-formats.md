# Slides, documents, print, email, native apps, Figma

The rules hold everywhere: a desk, real paper, one marker, blue for you, red pencil with words, marks that carry meaning. What changes is which files you use. Everything ready-made is in [kit/](../kit).

| In the kit | What it is |
|---|---|
| [art/icons](../kit/art/icons) (160), [doodles](../kit/art/doodles) (48), [stickers](../kit/art/stickers) (96), [stubby](../kit/art/stubby) (15) | Standalone SVGs with colors filled in |
| [frames](../kit/frames) | Buttons, fields, checkboxes, tape, pins, clips as SVG. Buttons and fields stretch as nine-slice with 26 px slices |
| [textures](../kit/textures) | Seamless paper, kraft and linen tiles, transparent, to lay over a stock color |
| [fonts](../kit/fonts) | Kevin Sans as TTF and WOFF2 |
| [tokens](../tokens) | Every color, shadow and timing as CSS and JSON |
| [looseleaf-lite.css](../kit/looseleaf-lite.css), [demo.html](../kit/demo.html) | The style in plain HTML: see [plain-html](plain-html.md) |

Recipe for paper in any tool: fill with the stock color; tile `fibre` at 240 px and `relief` at 192 px over it; add the umber shadow (1 px down, 1.5 px blur, 20%; then 12 px down, 22 px blur, -8 spread, 20%); turn the sheet by at most 0.6 degrees; keep the text level.

## Slides (HTML, PowerPoint, Google Slides, Keynote)

- In React, `SlideSheet` from [extras](../extras/README.md): 16:9, sized from its own width. Example with a cover, a chart, a **comparison**, a **quote**, a **timeline** and the ask: [demos/slides](../demos/slides/index.tsx) ([picture](../screens/demos/slides.jpg)).
- **Lay every slide out 960 px wide** (`<div className="w-[960px]">`). `SlideSheet`'s own type scales with its width, but the parts you put in it (`Timeline`, `Ticket`, `Mascot`, `Badge`) keep their pixel sizes and would look tiny at 1920. The tool below makes it sharp.
- One idea per sheet. At 960 px: title 44 px in script (`SlideSheet` does this), body 18 to 21 px, nothing under 13. Set by hand in PowerPoint on a 13.3 inch slide: title 40 to 44 pt, body 20 to 24 pt, nothing under 14.
- Change paper by purpose: cover on taped paper, numbers on graph, a quote on an index card, section breaks on kraft, the ask as a ticket.
- Circle the one number. Put the conclusion in the title and the evidence below it.
- In PowerPoint and Slides: install the TTFs, set the desk as the master's background, place a paper picture on it, and add tape and stickers from the kit as SVG or PNG. Use native text and native charts in ink, terracotta and blue so they stay editable.
- Animate by appearing only. No fly-ins.
- A slide has no tab bar, toast or offline state. From the checklist in AGENTS.md answer: desk and paper, one terracotta thing, three flourishes, categories, counts, reduced decoration, contrast. Add: can the title alone tell the story, and is it readable from four meters?

**To PDF and PNG:** `node <this repo>/tools/slides.mjs http://localhost:5173 out` writes `slide-1.png`... and `deck.pdf` from every `SlideSheet` on the page, with real, searchable words. Printing the page yourself gives a 50 MB file.

**Social image:** one `SlideSheet` with `className="aspect-square w-[540px]"` (or `aspect-[1200/630] w-[600px]`), then `node tools/slides.mjs <url> out --width 540 --no-pdf` for 1080 px. Big lettering, one mark, one drawing, no more than 15 words.

| Slide | How |
|---|---|
| Comparison | two smaller sheets on kraft, held differently, the same rows in the same order; circle only what changed |
| Quote | `Quote` on index-card paper, one highlighted phrase, the name below |
| Timeline | `Timeline` left, one sticky with the one thing to remember right |
| Week, opening days | `DayStrip` with `closed`, or `dayCellRecipe` for named days |
| The ask | a `Ticket` with a `Stamp` over its edge |

## Documents and PDF

- Desk off: the paper is the page. Cream `#f8f5ee` on screen, white for print.
- Script titles with a hand rule, body in Kevin Sans Hand 12 to 13 pt. For anything over about four pages, set long text in a plain reading face and keep the hand for headings, captions and marks.
- Margin notes and one callout per page. Totals circled. A stamp for status: DRAFT, FINAL.
- Tables: blue headings over a double rule, pencil lines between rows, no fills.

## Print, labels, cards

- Vector art prints at any size. Use the textures only on screen: real paper has its own tooth. Print on uncoated cream or kraft stock.
- Let real tape and stickers do what drawn ones do on screen.
- Keep 3 mm bleed, and put flags on the trim edge so they become real tabs.

## Email

- Tables, inline styles, background colors only. No tilt, no blend modes, no SVG (many clients drop it), so export art as PNG at double size.
- Outer cell `#a8c8bb`, inner cell `#f8f5ee`, 600 px wide, 1 px bottom border `#d9d2c4` instead of a shadow. Button: `#df6b3c` cell, 1.5 px `#2a2420` border, 5 px corners, ink text.
- Fonts: `"Kevin Sans Hand", "Comic Sans MS", "Trebuchet MS", sans-serif`. Assume the fallback is what people see, so let color, copy and one picture carry the style.
- Example: [demos/email.html](../demos/email.html) ([picture](../screens/demos/email.jpg)).

## iOS, Android, React Native, Flutter

- React Native Web and any web view can use the real components.
- Native: bundle the TTFs, tokens.json as your color set, `linen`, `relief` and `fibre` as tiled images, icons and stickers as vector assets, and `frames` as stretchable images (26 pt caps). In SwiftUI: `.resizable(capInsets: EdgeInsets(top: 26, leading: 26, bottom: 26, trailing: 26))`. On Android convert to 9-patch PNG.
- Draw state changes as separate images (rest, pressed, focus, disabled), as the web version does. Do not tint.
- Font sizing: the hand is large on its body. Set it at 88% of the size you would use for a system font, script at 75%, and the line height yourself.
- Keep system behavior: back gestures, pickers, share sheets, Dynamic Type, reduce motion.
- Haptics suit it: a light tap when a tick is drawn, a heavier one for a stamp.

## Figma and image tools

Import the SVGs as components, tokens.json as variables, textures as image fills set to Tile. Turn the sheet layer, not the frame. For generated images, describe: "cream paper with visible tooth on a sage green linen desk, light from the upper left, dark brown felt-tip lines with pressure, solid terracotta marker fills slightly off their outline, yellow highlighter, short brown shadows". Set the words yourself afterward.

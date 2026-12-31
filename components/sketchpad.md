# Sketchpad

A real drawing surface. Pointer, touch, pen pressure or the keyboard put strokes on paper, and every stroke is rendered by the interface's own pen (variable-width ribbons, pooled ends, felt / graphite / marker grain), so what people draw looks like the rest of the page. Undo, redo, export as svg, replay.

![Sketchpad examples](../screens/components/sketchpad.jpg)

## Must know

- **Set:** `tools`, `width`, `height`; `paper` on the canvas
- **Keep:** What people draw comes from the same pen as the interface, so it belongs.

```tsx
import { Sketchpad } from "@/components/ui/sketchpad"

export function Example() {
  return <Sketchpad className="max-w-2xl" onValueChange={(strokes) => save(JSON.stringify(strokes))} />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Notes, whiteboard, feedback on a picture, kids' apps.
- **Not for:** Precise drawing.
- **Goes with:** paper, toolbar toggles

## How it behaves

- Each tool button shows **a sample stroke made with that tool**, not an icon. The chosen one is boxed with highlighter behind its name.
- The four tools draw differently: felt is solid, pencil is dry and grainy, marker is see-through, highlighter is wide and sits under the ink.
- Choosing the highlighter switches the color to yellow, and **every sample stroke repaints** when the color changes.
- Swatches are ringed by hand when chosen. Undo and Clear stay dashed until something is drawn.

![Tools](../screens/interactions/sketchpad-tools.jpg)

Drawn states: rest, hover, checked, focus. They switch by CSS, so never rebuild them with background colors.

Timings used: press 90 ms.

Source: [`original/src/components/ui/sketchpad.tsx`](../original/src/components/ui/sketchpad.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/sketchpad.json`

## Props

**`Sketchpad`** The root: it owns the strokes, the pen in hand, the history and the export handle, and lays out a toolbar and a canvas when you give it no children. Strokes are plain JSON, stored in canvas units, so a saved drawing looks identical everywhere.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value / defaultValue` | `SketchStroke[]` |  | The drawing: { id, tool, color, size, pts: [x, y, pressure?][] }. Controlled or uncontrolled. Strokes without an id are given one. |
| `onValueChange` | `(strokes: SketchStroke[]) => void` |  | Called after every stroke, erase, undo, redo and clear. |
| `tool / defaultTool / onToolChange` | `"felt" \| "brush" \| "pencil" \| "marker" \| "highlighter" \| "eraser"` | `"felt"` | The pen in hand. The eraser removes whole strokes it touches. |
| `tools` | `SketchTool[]` | `["felt","pencil","marker","highlighter","eraser"]` | Which tools the toolbar shows and the keyboard offers. |
| `color / defaultColor / onColorChange` | `SketchColor` | `"ink"` | One of the theme's pens and accents: ink, ink-you, red, green, marker, tangerine, hi, teal, grape, bubblegum. Choosing the highlighter over a dark ink switches to yellow. |
| `size / defaultSize / onSizeChange` | `number` | `1` | Width multiplier of the tool's own nominal line. Presets: 0.6 fine, 1 medium, 1.9 bold. |
| `width / height` | `number` | `640 / 400` | The canvas's logical size. Strokes live in these units and the canvas scales to its container. |
| `readOnly` | `boolean` | `false` | Look, do not draw. The default toolbar is left out and the canvas becomes a labeled image. |
| `disabled` | `boolean` | `false` | Draws nothing, dims the toolbar, leaves the tab order. |
| `replay / replaySpeed` | `boolean / number` | `false / 1` | Draw the strokes on again, in order, each one uncovered along its own center line. Reduced motion shows the finished picture. |
| `apiRef` | `Ref<SketchpadHandle>` |  | undo(), redo(), clear(), replay(), strokes(), toSVG(), toDataURL() (svg, no canvas needed), toPNG() (async, null where there is no canvas). |
| `seed` | `string \| number` |  | Salts every stroke's hand. Leave it out and the same JSON draws the same picture in every browser. |

**`SketchpadCanvas`** The sheet the strokes land on. Pointer events with coalesced samples and pen pressure (palm rejection while a pen is in range), touch-action none, and keyboard drawing: arrows move a cursor, Space puts the pen down and lifts it. Children are guides printed under the strokes.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `paper` | `"plain" \| "ruled" \| "graph" \| "dots" \| "kraft"` | `"plain"` | What it is drawn on. |
| `paperProps` | `PaperProps` |  | Anything the sheet takes: tape, fastener, edge, stock. |
| `label` | `string` | `"Drawing"` | Accessible name of the canvas. |
| `seed` | `string \| number` |  | Pins the frame's hand. |

**`SketchpadToolbar`** A slip of paper that holds the controls. Any layout works; the parts only need to be inside the root.

**`SketchpadTools`** A radio group of tool buttons. Each shows a sample of what its pen writes, in the current color; the selected one is boxed and highlighted. Roving focus: arrow keys move and select.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tools` | `SketchTool[]` |  | Override the root's tool list for this group. |

**`SketchpadTool`** One tool button (Radix radio item and ink host).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `SketchTool` |  | Which tool. |
| `seed` | `string \| number` |  | Pins the hand. |

**`SketchpadColors`** A radio group of scribbled color swatches.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `colors` | `SketchColor[]` |  | Which swatches to show. |

**`SketchpadColor`** One swatch, named for screen readers (Ink, Blue, Red…).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `SketchColor` |  | Which color. |

**`SketchpadSizes`** A radio group of three pooled dots: fine, medium, bold.

**`SketchpadSize`** One width preset.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `"fine" \| "medium" \| "bold"` |  | Which preset. |

**`SketchpadUndo`** A ghost Button; disabled while there is nothing to undo. History keeps the last 100 steps, and clearing is one step.

**`SketchpadRedo`** A ghost Button; disabled while there is nothing to redo.

**`SketchpadClear`** A ghost Button that wipes the page. Undo brings it back.

## Examples to copy

- [Default](../original/src/docs/examples/sketchpad/01-default.tsx): Draw with the mouse, a finger or a pen. Every line is written by the same pen as the buttons: pressure swells it, felt pools where you stop, pencil has tooth.
- [Every pen](../original/src/docs/examples/sketchpad/02-every-pen.tsx): Felt, brush, pencil, marker and highlighter on one page. Same points, five materials: the grain and the blend come from the pen, not from the data.
- [Replay](../original/src/docs/examples/sketchpad/03-replay.tsx): A read-only sketchpad that draws itself on again, stroke after stroke, along each center line. Reduced motion shows the finished picture.
- [Your own toolbar](../original/src/docs/examples/sketchpad/04-graph-paper.tsx): The parts compose. A pencil-and-eraser sketchbook on graph paper, four colors, taped to the desk, with a plot already begun.
- [Postcard](../original/src/docs/examples/sketchpad/05-postcard.tsx): A real use: draw a card, watch a live thumbnail (the same strokes, read-only), save the picture as svg or copy the JSON to keep it in your database.

## Accessibility

- The canvas is role="application" (aria-roledescription "drawing canvas") with a name and a description of the keys; the drawn strokes are aria-hidden. Read-only, it is an image named "Drawing, N strokes".
- Keyboard drawing: arrow keys move a cursor (Shift = 32 units, Alt = 2), Space or Enter puts the pen down ("Pen down.") and lifts it ("Stroke added."), Escape cancels the stroke or hides the cursor. Leaving the canvas lifts the pen.
- Focus: Undo, Redo and Clear disable themselves when they have nothing left to do; if one of them had focus, focus moves to the canvas instead of falling to the top of the page. Every part composes its own `onClick` with the built-in action (call `event.preventDefault()` to cancel it).
- Shortcuts on the focused canvas: F felt, B brush, P pencil, M marker, H highlighter, E eraser (only tools that are offered), [ and ] change the width, Ctrl/Cmd+Z undo, Ctrl/Cmd+Shift+Z or Ctrl+Y redo.
- Tools, colors and widths are radio groups (Radix): Tab enters a group, arrow keys move and select. Every swatch has a color name; toolbar buttons are at least 28 px with a bigger hit area.
- Adding, erasing, undoing and clearing are announced politely ("Stroke added. 3 strokes.").
- Windows high contrast: the strokes keep their own colors (forced-color-adjust: none), the toolbar gets real outlines. Reduced motion: replay shows the finished drawing at once.
- Touch: the canvas sets touch-action: none so drawing never scrolls the page. That also means a canvas that fills the screen on a phone traps the scroll: leave a margin around it, or put it in a tab or dialog. Palm rejection: a finger is ignored for 1.5 s after the pen was last seen near the screen (and a palm that got there first is dropped when the pen lands), so a person who switches between pencil and finger is never locked out.
- Scale: a stroke is stored as thinned points (samples closer than 0.8 units are held back) and drawn by the pen as ribbons, which is about 15 to 30 KB of svg for a hundred points and up to 1 MB for a very long scribble; the finished markup is cached (bounded by size, 24 MB) and a live stroke is previewed with at most 480 points. A page with many hundreds of long strokes belongs in the replay/export flow (toSVG), not in a live canvas.

Related: [signature-pad](signature-pad.md), [corkboard](corkboard.md), [paper](paper.md), [reveal](reveal.md). [All components](INDEX.md)

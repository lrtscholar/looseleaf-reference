# Progress

A bar somebody hatched in pencil and is coloring in with a marker. The marker is one full-length pass revealed by a CSS clip up to the value, so changing the value is a transition, not a redraw. Without a value it becomes a scribble sliding across. Radix Progress underneath.

![Progress examples](../screens/components/progress.jpg)

## Must know

- **Set:** `value`, `tone` (marker, hi, green, blue), `size`
- **Watch:** Default is terracotta: pick another beside a terracotta button. Needs `aria-label`. No red tone. For "low" use `tone="hi"` and say it in a red badge
- **Keep:** Pencil hatch being colored in by marker; with no value a scribble slides across. Change tone by meaning: marker, highlighter, green, red.

```tsx
import { Progress } from "@/components/ui/progress"

export function Example() {
  return <Progress value={66} className="w-[60%]" aria-label="Chapter progress" />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Uploads, onboarding, budgets, goals.
- **Not for:** A count under ten (tally); unknown waits under a second.
- **Goes with:** tally, badge, card, attachment

## How it behaves

- The bar is colored in by hand inside a pencil box. It grows by uncovering more shading (300 ms), so the texture never stretches.
- **Not known yet**: a short hatched piece slides along (1600 ms loop).
- **Done** turns green, adds a tick, and the button changes from Start to Pause to "All done".

![Running](../screens/interactions/progress-run.jpg)

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/progress.tsx`](../original/src/components/ui/progress.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/progress.json`

## Props

**`Progress`** Radix Progress.Root (role=progressbar with aria-valuenow / min / max, data-state loading \| complete \| indeterminate) and its Indicator, both drawn hosts. The Indicator (data-slot="progress-indicator") is stretched over the whole bar and clipped to the value.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` | `number \| null` |  | How far along, out of `max`; clamped to 0..max (an upload that reports 100.4 is a full bar; Radix alone would call that invalid and start the waiting animation). Leave it out, pass null or NaN for an indeterminate bar (no aria-valuenow). |
| `max` | `number` | `100` | The scale: value 3 of max 5 is 60 %. |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | 12, 16 or 20 px tall. Any h-* class in `className` wins; the drawing follows the box. |
| `tone` | `"marker" \| "hi" \| "green" \| "blue"` | `"marker"` | The ink: terracotta marker, highlighter, grass marker or sky marker. |
| `getValueLabel` | `(value: number, max: number) => string` |  | Radix: builds aria-valuetext. Or pass aria-valuetext yourself. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always draws the same bar. Default: derived from useId(). |

## Examples to copy

- [Default](../original/src/docs/examples/progress/01-default.tsx): A pencil-hatched box colored in with a marker as far as the value says. Change the value and the marker glides to it (a CSS clip on a full-length pass; nothing is redrawn).
- [Sizes, tones and waiting](../original/src/docs/examples/progress/02-sizes-tones-waiting.tsx): sm, default and lg; marker, highlighter, grass and sky inks. Without a value the bar is indeterminate: a marker scribble slides across (it holds still, mid-bar, with reduced motion).
- [Upload queue](../original/src/docs/examples/progress/03-uploads.tsx): A real-world use: three files at different speeds, an indeterminate bar while one is being checked, a green bar and a tick when it is done. Progress is announced through aria-valuenow; the percentage is text.
- [Steps](../original/src/docs/examples/progress/04-steps.tsx): `max` sets the scale, so value and max can be a step and a step count. The label is the only text; the bar has the same value in aria-valuenow and aria-valuemax.
- [Demo](../original/src/docs/examples/progress/50-demo.tsx): Official `progress-demo`: the bar starts at 13 and jumps to 66 half a second later. The marker is drawn once, full length, and revealed to the value, so the change is a CSS transition. Only addition: an `aria-label`, which a progressbar needs.

## Accessibility

- role="progressbar" with aria-valuemin, aria-valuemax and aria-valuenow (omitted while indeterminate); Radix also sets data-state, data-value and data-max. Give it a name with aria-label or aria-labelledby; use aria-valuetext for "Step 2 of 5" style text.
- It is a status display, not a control: not focusable. Put the percentage in text next to it if people need the number; screen readers get it from aria-valuenow.
- The drawing is aria-hidden and pointer-events: none. The hatch shows how much is left even when the marker's hue is hard to tell; in Windows high contrast the ink is replaced by a real border and a Highlight fill.
- Reduced motion (the OS setting or data-motion="reduced"): value changes jump instead of gliding and the indeterminate scribble stops, sitting still in the middle of the bar.
- Right-to-left: the marker grows from the right and the indeterminate window slides right to left.

Related: [slider](slider.md), [spinner](spinner.md), [skeleton](skeleton.md), [field](field.md). [All components](INDEX.md)

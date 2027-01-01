# Calendar

A month on planner paper. The grid is ruled by hand, the day you chose is circled in marker, today is underlined in felt, a range is one highlighter swipe per week, and a day you may not pick is hatched out in pencil. react-day-picker v10 underneath: single, multiple and range selection, locales, right-to-left, week numbers, dropdown captions, several months.

![Calendar examples](../screens/components/calendar.jpg)

## Must know

- **Set:** `mode="single"`, `selected`, `onSelect`, `disabled={{ before: today }}`. Several days: `mode="range"`, `selected={{ from, to }}`, `excludeDisabled` (a range cannot run over a taken day), `max` (counts nights: 4 is five days)
- **Watch:** No hatching without `disabled`. No paper of its own: put it in a Card. Cells 40 px, arrows 32: on phones `className="[--cell:2.75rem]"`, which needs 308 px inside the card (`px-2`), or use `DayStrip`
- **Keep:** Days you cannot pick are hatched out in pencil, so past days read as crossed off up to today; today carries only a blue felt underline; the chosen day is circled in marker; a range is one highlighter swipe per week. Four marks, no color fills.

```tsx
import * as React from "react"
import { Calendar } from "@/components/ui/calendar"

export function Example() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return <Calendar mode="single" selected={date} onSelect={setDate} sheet />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Booking, habit and period tracking, planners, date filters, availability.
- **Not for:** A birthday (type it or use dropdown captions); a time of day.
- **Goes with:** date-picker, popover, index-card, card

## How it behaves

The calendar has four different day marks, one per meaning, and none relies on color alone.

| Day | Mark | How it is made |
|---|---|---|
| Not available (past days on the home page) | **Diagonal pencil hatching** behind a grayed number | mask tile, `--ll-pencil-mark` at 55% opacity, inset 3 px |
| Today | A short **blue felt underline**, nothing else | 18% inset each side, 11% from the bottom, `--ll-ink-you` |
| Chosen | A **terracotta marker ring** that overlaps its own start, over a 26% terracotta wash, number bold | ring bleeds 3 px outside the cell; several ring drawings, picked by date, so neighbors differ |
| Days of the next or previous month | Lighter, thinner gray number, no hatching unless also unavailable | `text-pencil-text`, normal weight |

The hatching runs through the month and *stops* at today, so the sheet reads as days already crossed off a wall planner. It comes from `disabled={{ before: today }}`. Without that prop there is no hatching.

- **Hover a free day**: a flat highlighter-yellow patch with 6 px corners fills the cell. No outline, no motion. A hatched day does not react.
- **Click**: the ring and wash appear on the new day at once and leave the old one. There is no travel animation.
- **Arrow keys**: a blue pen ring, larger than the cell (8 px out), marks the focused day. The terracotta ring stays on the chosen day, so both can show at once.
- **Next or previous**: the ghost arrow gets its yellow swipe, the caption changes, no slide. A six-week month makes the sheet one row taller, so leave room below.
- **Range**: one highlighter swipe per week row, with closed ends only where the range starts, ends or wraps.
- **Grid**: lines are pencil with small skips. The rule under the weekdays is the darkest.
- **On the home page** it lies on card stock, tilted under a degree, with one strip of tape on the top left corner.

Use in apps: bookings, habit trackers, due dates, attendance (hatch what is over, ring what is chosen).

![Day marks](../screens/interactions/calendar-past-days.jpg)
![States](../screens/interactions/calendar-states.jpg)

Source: [`original/src/components/ui/calendar.tsx`](../original/src/components/ui/calendar.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/calendar.json`

## Props

**`Calendar`** A react-day-picker `DayPicker`, so every prop of DayPicker works (`mode`, `selected`, `onSelect`, `required`, `disabled`, `hidden`, `modifiers`, `locale`, `dir`, `numberOfMonths`, `startMonth` / `endMonth`, `showWeekNumber`, `weekStartsOn`, `footer`, `timeZone`, ...). The root is transparent so it sits on the paper it is placed on (Card, Popover, Page); `sheet` gives it a sheet of its own.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `captionLayout` | `"label" \| "dropdown" \| "dropdown-months" \| "dropdown-years"` | `"label"` | The month name in script, or native month / year selects drawn in pencil boxes. Dropdowns default to a hundred years back (set `startMonth` / `endMonth`). |
| `showOutsideDays` | `boolean` | `true` | Days of the neighboring months in the first and last week, in graphite. |
| `buttonVariant` | `ButtonProps['variant']` | `"ghost"` | Variant of the previous / next month Buttons (real Buttons: hover swipe, press and drawn focus ring). |
| `ruled` | `boolean` | `true` | Hand-rule the grid (weekday rule, week rules, day rules, a red margin rule beside the week numbers). `false` leaves the page plain. |
| `sheet` | `boolean \| PaperProps` | `false` | Put the calendar on a sheet of paper. `true` is a card; an object passes `stock`, `edge`, `tilt`, `tape`, `tapeKind`, `fastener`, `fastenerTone`, `fastenerClassName`, `shadow` and `seed` to Paper. A paper clip is set between the next-month arrow and the caption (not on the arrow); `fastenerClassName` moves it. |
| `seed` | `string \| number` |  | Pins the hand: the same seed always rules the same grid. |
| `components` | `Partial<CustomComponents>` |  | Swap any DayPicker part; yours are merged over ours. |
| `classNames` | `Partial<ClassNames>` |  | Same keys as upstream shadcn (`root`, `months`, `month`, `nav`, `month_caption`, `weekday`, `day`, `today`, `range_start`, ...); merged over the defaults. |

**`CalendarDayButton`** The button of one day, exported as upstream does so you can wrap it in `components.DayButton`. A plain `<button>` with no ink of its own: its marks are CSS masks keyed on `data-selected-single`, `data-range-start\|end\|middle` and `data-v` (the hand that draws them, from the date). Adds `aria-current="date"` on today.

## Examples to copy

- [Planner page](../original/src/docs/examples/calendar/01-planner-page.tsx): One chosen day, circled in marker; today underlined; the days before the 3rd hatched out. On its own sheet of card, taped at the corner. (Fixed dates, so the page looks the same tomorrow.)
- [A range across two months](../original/src/docs/examples/calendar/02-range-two-months.tsx): Pick a first and a last day and each week gets one highlighter swipe with chisel ends; week numbers go in the margin behind a red pencil rule.
- [Dropdowns and limits](../original/src/docs/examples/calendar/03-dropdowns-and-limits.tsx): Month and year are native selects in pencil boxes, so jumping to a birthday takes two taps. Weekends and the past are hatched out and cannot be chosen; the arrows stop at the ends of the range.
- [Book a call](../original/src/docs/examples/calendar/04-book-a-call.tsx): A calendar on a card with time slots beside it: the chosen day drives the slots, the chosen slot drives the button. Weekends are closed, so they are hatched.
- [Other languages](../original/src/docs/examples/calendar/05-locales.tsx): Pass a react-day-picker locale: Spanish starts the week on Monday; Arabic runs right to left, with Eastern Arabic numerals and one-letter weekdays (a `formatWeekdayName`, since the short names of that language do not fit a cell), and the rules, arrows and swipe ends turn around with it.

## Accessibility

- The month is a `role=grid` table named by its caption, days are buttons with the full date as their name ("Today, Thursday, September 17th, 2026, selected"), and the selected cell has `aria-selected`. Today also carries `aria-current="date"`. All of that is react-day-picker's.
- One day is the tab stop (roving tabindex). Arrow keys move by day and week, Home and End to the week edge, PageUp / PageDown by month, Shift with them by year, Enter and Space select. Right-to-left swaps the horizontal arrows.
- The previous / next buttons keep `aria-disabled` (not `disabled`) at the end of `startMonth` / `endMonth`, so focus is not lost when you reach the limit.
- Nothing depends on hue alone: the chosen day is circled and bold, a range is a swipe with bold ends, a disabled day is hatched (and unclickable), today is underlined, and focus is a drawn blue loop that bleeds past the cell. The month caption is a polite live region, so paging announces the new month.
- Touch: a day is 40 px by default, 34 px in compact density and 30 px in calm. In a space narrower than the month the days shrink but stay square, so the ruled lines always fall between them, and several months stack instead of squeezing side by side.
- Forced colors (Windows high contrast): the masks give way to real borders: a border round the chosen day, top and bottom borders on a range, an underline for today, a line-through for disabled days and a Highlight outline for focus.
- Reduced motion: month changes do not animate (`animate` is off by default).

Related: [date-picker](date-picker.md), [popover](popover.md), [card](card.md), [button](button.md). [All components](INDEX.md)

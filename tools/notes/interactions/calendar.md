# calendar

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

![Day marks](calendar-past-days.jpg)
![States](calendar-states.jpg)

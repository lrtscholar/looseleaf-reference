# Extras: pieces the original does not have

Sixteen additions and a set of charts in the same hand, mostly for phone apps. They use the original's pens, tokens and state rules. Copy the whole [components](components) folder (the installer puts it at `components/extras`), since they share [ink.ts](components/ink.ts).

![All extras](../screens/extras/all.jpg)

| Piece | What it is | Use it for | Key props |
|---|---|---|---|
| [TabBar, TabBarItem](components/tab-bar.tsx) | Strip of card torn along the top. The current place has a highlighter swipe behind its icon and a blue felt bar at the edge | Phone navigation, 3 to 5 places | `active`, `icon`, `badge`, `asChild` for router links, `fixed` |
| [AppBar](components/app-bar.tsx) | Script title, actions, one pencil rule | Top of every phone screen; `md:hidden` when a sidebar takes over | `leading`, `title`, `subtitle`, `actions`, `sticky` |
| [AddButton](components/add-button.tsx) | A round of terracotta marker | The one main action | `label` |
| [DayStrip](components/day-strip.tsx) | A week in the calendar's language: hatched, underlined, circled, with event dots | Planners, bookings, trackers. Past days stay pressable here, so people can look back | `from`, `days`, `today`, `value`, `onChange`, `events`, `closed` (hatches days that cannot be chosen) |
| [HabitGrid](components/habit-grid.tsx) | Weeks of done, partly, missed, today and to come, in one drawing. A day that becomes done is stamped on | Habits, attendance, practice | `days` (`done`, `part`, `missed`, `today`, `future`, `rest`), `cols`, `cell`, `tone` |
| [OnLines](components/on-lines.tsx) | Puts words of any size on the printed lines of their sheet, wrapped or not ([how](../guide/paper.md#words-on-the-lines)) | Everything on ruled paper, notebooks and index cards | any `div` prop; `data-off-lines` on what should stay out |
| [Charts](components/charts) | Fifteen chart types in one folder, and a board to make your own: dot rows, picture rows, waterfall, ruler, opinions, slope, forecast, guess, small charts, tape timeline, waffle, jars, ribbons, dot plot, quadrants | Any screen with figures. **Which one for which question: [guide/charts.md](../guide/charts.md)** | `label`, `data`, `onSelect`, `onMove`, `loading` |
| [CheckRow](components/check-row.tsx) | A to-do line. The tick is written, then the words are struck | Tasks, packing, steps | `checked`, `onCheckedChange(checked, row)`, `detail`, `trailing`, `disabled` for a list that is only read |
| [StatSlip](components/stat-slip.tsx) | One figure on a graph-colored slip (add `rules="graph"` for the printed grid); `record` circles it | Dashboards | `label`, `value`, `unit`, `note`, `trend`, `good` (is that direction welcome), `record` |
| [Timeline, TimelineItem](components/timeline.tsx) | Steps down a pencil line: done ticked, now filled, next dashed | Delivery, programs, history | `state`, `title`, `time`, `icon`. A mark whose state changes is wiped on |
| [EdgeFlag](components/edge-flag.tsx) | The index card's colored flag, for any sheet, with room for a word | Categories everywhere | `tone`, `top`, `side` |
| [SyncNote](components/sync-note.tsx) | A quiet line: saving, saved, offline, failed | Any app that saves by itself | `state`, `onRetry` |
| [SlideSheet](components/slide-sheet.tsx) | A 16:9 sheet on the desk, sized from its own width | Slides, social images, covers. Lay out at 960 px wide; `tools/slides.mjs` makes PDF and PNG | `kicker`, `title`, `footer`, `page`, any paper prop |
| [WriteOn](components/write-on.tsx) | Any icon or doodle, written stroke by stroke, then colored in | Empty states, goals reached, section icons | `name` or `def`, `size`, `tone`, `pace`, `delay` (seconds) |
| [ProgressLoop](components/progress-loop.tsx) | A goal as a circle gone round with a marker. The pen carries on when the value changes, and it turns green when closed | Daily goals, budgets, course progress | `value` (0 to 1), `label`, `size`, `tone` |
| [TallyUp](components/tally-up.tsx) | A tally that grows: only the new stroke is drawn | Streaks, right answers, sets done | as `Tally` |
| [FreshNumber](components/fresh-number.tsx) | A figure that soaks in again when it changes | Counts, totals, scores | `value`, `live` |

![WriteOn, a ticked row, marks, a signature and ProgressLoop, frame by frame](../screens/motion/pen.jpg)

**Also with the installer:** [looseleaf-fixes.css](looseleaf-fixes.css) (small repairs, five movements for [paper that leaves](../guide/animation.md)) and [kevin-sans-extra.css](kevin-sans-extra.css): 111 letters and signs the font lacks (£ € ¥ ° ½ ø æ ß ł š ¿), drawn with the same pen by [build_font_extra.py](../tools/build_font_extra.py).

**A second hand:** [pencil/](../pencil/GUIDE.md) has colored-pencil pictures for navigation, link cards and exercises (some move), with a switch back to felt tip. Install with `--pencil`.

**A repaired hook:** [use-mark-ink.tsx](hooks/use-mark-ink.tsx) stands in for the original. Without it, marks inside a sheet that is still dropping land up to 60 px beside their words. The installer and the registry already use it; if you copy `hooks/` by hand, take this one.

**New drawings** are in [components/art](components/art): 21 icons (five of them exercises), 3 doodles, 2 stickers. `import "@/components/extras/art/register"` once and use them by name with `Icon`, `Doodle` and `Sticker`. How to draw more: [guide/draw-icons.md](../guide/draw-icons.md).

![New icons](../screens/extras/icons.jpg)

Code for all of them on one page: [examples/all.tsx](examples/all.tsx).

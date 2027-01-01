# Extras: pieces the original does not have

Twenty-four additions and a set of charts in the same hand, mostly for phone apps. They use the original's pens, tokens and state rules. Copy the whole [components](components) folder (the installer puts it at `components/extras`), since they share [ink.ts](components/ink.ts).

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
| [ScreenStack, useScreens](components/screen-stack.tsx) | Screens as a pile of sheets; drag from the left edge, Escape or Back takes one off | Opening a thing, and something inside it | `useScreens(first, { history, tab })` gives `push`, `swap`, `open`, `back`, `home`, `tab`, `setTab`, `hold`; children `(screen, nav)` |
| [DividerTabs](components/divider-tabs.tsx) | Colored dividers at the edge of a page; the leaf turns | Days, chapters, parts of one thing | `items` (`value`, `label`, `tone`), `value`, `onValueChange`, `side`; children `(value)` |
| [PullSheet](components/pull-sheet.tsx) | A torn sheet over a map, at three heights | A list about a picture that stays usable | `height` (`peek`, `half`, `full`), `onHeightChange`, `peek`, `header` |
| [Hotspot](components/hotspot.tsx) | A place in a drawing: yellow when pointed at, framed in yellow when chosen | Maps, floor plans, diagrams | `at` in percent, `label`, `chosen`, `shape` |
| [SwipeRow](components/swipe-row.tsx) | A row that slides off colored notes | Shortcuts in a list; repeat them behind "..." | `start`, `end`: `label`, `icon`, `tone`, `onAct` |
| [FanButton](components/fan-button.tsx) | `AddButton` that tosses up two to four sticky notes | More than one thing to add | `label`, `choices` |
| [Trail](components/trail.tsx) | A way with stops; the pen walks on when one is done | Courses, programmes | `stops` (`id`, `label`, `detail`, `picture`), `done`, `open`, `onOpen(stop, state, el)` |
| [StepStrip](components/step-strip.tsx) | Boxes gone over in yellow, the current one underlined | One question per screen | `count`, `at`, `label` |
| [NextPrev](components/next-prev.tsx) | Two buttons that name the neighbours, "3 of 6" between them | From one bed, letter or day straight to the next | `items`, `value`, `onChange`, `around`; children: the page |
| [WalkIn](components/walk-in.tsx) | A camera in front of a square drawing | A house, a garden, a floor plan as the menu | `to` in percent, `strip` |
| [useOpenSheets, SheetTabs](components/open-sheets.tsx) | Tabs for what lies open, one sheet or two, the browser's Back for both | Desktop tools | `go(doc, { beside })`, `back`, `beside`, `close`, `side("left")`, `scroll(doc)` |

![Ways to move around an app](../screens/extras/navigation.jpg)

The last eleven are for moving around an app: when to use which, and frame by frame, in [guide/navigation.md](../guide/navigation.md).

![WriteOn, a ticked row, marks, a signature and ProgressLoop, frame by frame](../screens/motion/pen.jpg)

**Also with the installer:** [looseleaf-fixes.css](looseleaf-fixes.css) (small repairs, five movements for [paper that leaves](../guide/animation.md)) and [kevin-sans-extra.css](kevin-sans-extra.css): 111 letters and signs the font lacks (£ € ¥ ° ½ ø æ ß ł š ¿), drawn with the same pen by [build_font_extra.py](../tools/build_font_extra.py).

**Icons and pictures:** [pencil/](../pencil/GUIDE.md) has the icons new apps start with, for navigation, link cards and exercises (some move), in Blend, Felt and Pencil with a switch. The installer brings them.

**A repaired hook:** [use-mark-ink.tsx](hooks/use-mark-ink.tsx) stands in for the original. Without it, marks inside a sheet that is still dropping land up to 60 px beside their words. The installer and the registry already use it; if you copy `hooks/` by hand, take this one.

**New drawings** are in [components/art](components/art): 26 icons (five of them exercises), 3 doodles, 2 stickers. `import "@/components/extras/art/register"` once and use them by name with `Icon`, `Doodle` and `Sticker`. How to draw more: [guide/draw-icons.md](../guide/draw-icons.md).

![New icons](../screens/extras/icons.jpg)

![Map pin, ferry, lighthouse, tent, cassette](../screens/extras/icons-app.jpg)

Code for all of them on one page: [examples/all.tsx](examples/all.tsx), and for moving around [examples/navigation.tsx](examples/navigation.tsx).

# Extras: pieces the original does not have

Eleven additions in the same hand, mostly for phone apps. They use the original's pens, tokens and state rules. Copy the whole [components](components) folder (the installer puts it at `components/extras`), since they share [ink.ts](components/ink.ts).

![All extras](../screens/extras/all.jpg)

| Piece | What it is | Use it for | Key props |
|---|---|---|---|
| [TabBar, TabBarItem](components/tab-bar.tsx) | Strip of card torn along the top. The current place has a highlighter swipe behind its icon and a blue felt bar at the edge | Phone navigation, 3 to 5 places | `active`, `icon`, `badge`, `asChild` for router links, `fixed` |
| [AppBar](components/app-bar.tsx) | Script title, actions, one pencil rule | Top of every phone screen; `md:hidden` when a sidebar takes over | `leading`, `title`, `subtitle`, `actions`, `sticky` |
| [AddButton](components/add-button.tsx) | A round of terracotta marker | The one main action | `label` |
| [DayStrip](components/day-strip.tsx) | A week in the calendar's language: hatched, underlined, circled, with event dots | Planners, bookings, trackers. Past days stay pressable here, so people can look back | `from`, `days`, `today`, `value`, `onChange`, `events` |
| [HabitGrid](components/habit-grid.tsx) | Weeks of done, partly, missed, today and to come, in one drawing | Habits, attendance, practice | `days`, `cols`, `cell`, `tone` |
| [CheckRow](components/check-row.tsx) | A to-do line. The tick is written, then the words are struck | Tasks, packing, steps | `checked`, `onCheckedChange(checked, row)`, `detail`, `trailing` |
| [StatSlip](components/stat-slip.tsx) | One figure on a graph-colored slip (add `rules="graph"` for the printed grid); `record` circles it | Dashboards | `label`, `value`, `unit`, `note`, `trend`, `good` (is that direction welcome), `record` |
| [Timeline, TimelineItem](components/timeline.tsx) | Steps down a pencil line: done ticked, now filled, next dashed | Delivery, programs, history | `state`, `title`, `time` |
| [EdgeFlag](components/edge-flag.tsx) | The index card's colored flag, for any sheet, with room for a word | Categories everywhere | `tone`, `top`, `side` |
| [SyncNote](components/sync-note.tsx) | A quiet line: saving, saved, offline, failed | Any app that saves by itself | `state`, `onRetry` |
| [SlideSheet](components/slide-sheet.tsx) | A 16:9 sheet on the desk, sized from its own width | Slides, social images, covers | `kicker`, `title`, `footer`, `page`, any paper prop |

Code for all of them on one page: [examples/all.tsx](examples/all.tsx).

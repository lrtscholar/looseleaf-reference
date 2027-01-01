# Apps: phone, desktop, dashboard

A Looseleaf app is a desk with the current page on it. Navigation is a pad you keep to hand. Look things up here; what every app needs is in [first-build](first-build.md). Everything you make in the app is a piece of paper with a history: ticked, struck, stamped, filed.

**How people get from one place to the next** is a page of its own, with seven more apps built around it. Read it too: [navigation](navigation.md).

Working examples, all built from this guide. Start from the nearest one:

| Demo | Has |
|---|---|
| [phone](../demos/phone/index.tsx) ([picture](../screens/demos/phone.jpg), [desktop](../screens/demos/phone-desktop.jpg)) | one file: tasks, week strip, drawer form, tab bar that becomes a sidebar |
| [plants](../demos/plants/app.tsx) ([picture](../screens/demos/plants.jpg)) | list, **detail page with history**, add form, its own icons, a drawing that grows with each job |
| [bakery](../demos/bakery/App.tsx) ([picture](../screens/demos/bakery.jpg)) | desktop back office: **table with filter, sort and selection, one order with a changing status, low stock, and every loading, empty, error, saving and failed state** |
| [flashcards](../demos/flashcards/App.tsx) ([picture](../screens/demos/flashcards.jpg)) | a game where every action has its own movement, quiz, score, streak |
| [training](../demos/training/index.tsx) ([picture](../screens/demos/training.jpg)) | phone: a session with a **rest timer**, an invented control to drag and load, a receipt at the end, records, one exercise with its chart |
| [writing](../demos/writing/index.tsx) ([picture](../screens/demos/writing.jpg)) | desktop and phone: long reading, **margin comments, suggested changes**, sources with search and tags |
| [dashboard](../demos/dashboard/index.tsx) ([picture](../screens/demos/dashboard.jpg)) | one page of figures |

## Phone shell

`ll-desk` on a `div` needs `textures={["linen"]}` on `InkProvider`, or the desk is flat green. `<Desk className="min-h-dvh ...">` brings its own.

```tsx
<div className="ll-desk min-h-dvh overflow-x-clip pb-28">
  <AppBar title="Today" subtitle="Thursday 17 September" actions={<Button variant="ghost" size="icon" aria-label="Search"><Icon name="search" /></Button>} />
  <main className="grid gap-5 px-5 pt-5"> ...cards... </main>
  <AddButton label="Add a task" className="fixed end-4 bottom-24 z-40" />
  <TabBar>
    <TabBarItem asChild active icon={<Picture name="home" size={28} coloured />}><Link to="/">Today</Link></TabBarItem>
    ...three to five
  </TabBar>
</div>
```

The places you are not in show as line drawings: `coloured={false}`. In a sidebar use `size={26}`.

- `AppBar`, `TabBar`, `AddButton`, `DayStrip`, `CheckRow`, `HabitGrid`, `StatSlip`, `Timeline`, `EdgeFlag`, `SyncNote` are in [extras](../extras/README.md). The original has no phone navigation, so use these rather than inventing one. Sheets that stack, dividers, a sheet over a map, swipes, a trail: [navigation](navigation.md).
- The round `AddButton` floats over the last 80 px of the list. If rows end in buttons of their own, give the list `pb-24`, or put the add button in the `AppBar` instead.
- Desk shows as a 20 px gutter (`px-5`) and between cards. A reading or form screen may be one full sheet instead (see `login-05`).
- Flags stick out 15 px. A 20 px gutter holds them; at 16 or less they are cut off.
- Put `overflow-x-clip` on the root: torn bars bleed a few pixels past the edge.
- Touch targets are 44 px. Buttons default to 36, so give the main ones `size="lg"` or `min-h-11`.
- Inputs at 16 px or more, or iOS zooms.
- `Stepper` buttons are 30 px: `className="h-11 [&_button]:size-11"`. Checkboxes and switches are small on purpose, so make the whole row the target (`CheckRow` does).
- `<Toaster position="top-center" />` on phones, once at the root: bottom positions cover the tab bar. On a desktop use `bottom-right`, or it covers the page title: `position={useIsMobile() ? "top-center" : "bottom-right"}`.
- One terracotta thing per screen: either the `AddButton` or a button, not both.

## Which part for which phone need

| Need | Use |
|---|---|
| Main places | `TabBar` |
| Tools of one page (comments, share, assistant) | icon buttons in `AppBar actions`, with their count; each opens a `Drawer`. Not more tabs |
| Page title and actions | `AppBar` |
| List | `Item` in an `ItemGroup` on one card; `IndexCard` with flags when each is a thing with content |
| Details | a page of its own (below); `Drawer` for a quick look |
| Add or edit something small | `Drawer`, keyboard-safe, with the main button at its foot |
| Choose from many | `NativeSelect` |
| Row actions | a visible `...` button that opens a `Drawer` or `DropdownMenu`; swipe is only a shortcut |
| Date | `DayStrip`, then `Calendar` in a `Drawer` |
| Tell | `toast` at the top, so it does not cover the tab bar |
| Offline | `SyncNote`, and Stubby `unplug` when there is nothing to show |
| Pull to refresh, loading | `Skeleton` in the shape of the list |

## A detail page

What a list row opens. From [plant-page.tsx](../demos/plants/plant-page.tsx) and [OrderPage.tsx](../demos/bakery/OrderPage.tsx):

1. `AppBar` with a back arrow (`leading`), the thing's name with its mark, one line of what it is.
2. **What it looks like, first**: a `Polaroid`, `Receipt` or `IndexCard` on different paper from the rest, held by a clip or tape, with two or three facts and its filing number.
3. What can be done now: one terracotta button, the others `outline`. The thing that is due is circled.
4. Where it stands or what happened: a `Timeline`, newest first, tallies for repeats. A new entry gets `animate-toss`.
5. Dangerous actions last, small, `ghost`, behind an `AlertDialog`.

It needs an entrance and the motion of its own actions. Confetti belongs to the list, not here.

## One app, phone and desktop

The [phone demo](../demos/phone/index.tsx) does this. Below `md` it is the phone shell; from `md` up:

| On the phone | From `md` up |
|---|---|
| `TabBar` | `className="md:hidden"`; a `Sidebar` pad with the same places takes over |
| `AppBar` | `className="md:hidden"`; the page starts with a script heading straight on the desk, with a hand rule |
| `AddButton` | `className="md:hidden"`; an ordinary terracotta `Button` with the same words sits at the end of the heading row |
| `Drawer` form | may stay a drawer, or become a `Dialog` |
| One column of cards | two or three columns with `items-start`, so heights stay uneven |

**Tabs on open desk.** A tab and its page are one sheet. If the tab shows a single card, put `TabsList` directly on that card's top edge. If it shows several cards, use `variant="line"` on one card, or a `ToggleGroup`: there is no sheet for a tab to join.

## Tablet and desktop shell

- `SidebarProvider` + `Sidebar` + `SidebarInset`. Compare all 16 layouts in [hands-on/sidebars](hands-on/sidebars.md). Start from `sidebar-07` (collapses to icons) or `sidebar-08` (the page is a sheet beside the pad). It becomes a sheet on phones by itself; with a `TabBar`, hide the sidebar below `md`.
- One main sheet, 960 to 1200 px wide at most, on the desk. Data tables may be full width with `tilt={false}`.
- List and detail: `Resizable`, or `inbox` and `chat-app`.
- `Command` on Ctrl or Cmd K, with a visible search button.
- Desktop windows (Electron, Tauri): the title bar is a strip of `slip` paper with the pencil rule under it. Keep the system window buttons.

## Dashboard

1. Title with a hand rule, and the range as a `ToggleGroup`.
2. Up to four `StatSlip`s on `graph`. Say the change in words with an arrow, not only in color. Circle one if it is a record.
3. One big chart with one annotation. Answer the question people open the page with.
4. One different paper: balances as a `Receipt`, a sticky for what needs doing now.
5. The table, on plain paper, `compact` if it is long.

Set `data-density="compact"` on the table area, `calm` on admin pages. Never tilt a sheet that holds a table.

## Patterns people ask for

| Pattern | How it is drawn |
|---|---|
| **Low, late, over the limit** | a red `Badge` with an icon and the word next to the name, the figure circled in red, and the limit in the next column. The `Progress` gets `tone="hi"` (yellow); it has no red. Collect them on a pinned sticky ("Running low") with one action |
| **Doing something to several rows** | when rows are chosen, a line at the foot of the same card: "3 chosen, £127.40", a ghost Clear, one terracotta button that says the number ("Mark 3 ready"). Not a floating bar |
| **A table on a phone** | below `md` the table becomes a list on the same card: name and status on the first line, two facts in graphite below, the figure at the end. Same data twice: put `hidden md:block` on a `div` **around** the `Table` (on the table itself its empty frame stays as a gap) and `md:hidden` on the list. Sorting becomes a `NativeSelect` |
| **A session with a timer** (workout, cooking, focus) | the current step is one pinned card; the others are a `Timeline` below. Between steps the card shows `ProgressLoop` with the time left in it, "Skip" and "+ 30 s". Keep the **end time** and compute what is left from it, never count down a variable. On other pages a small chip in the `AppBar` leads back. The end is a `Receipt` with the total circled and a stamp ([today.tsx](../demos/training/today.tsx)) |
| **How to do something with what you have** (an exercise, a recipe, a repair) | the big picture moves, the choice of equipment stands right under it, and changing it keeps the movement and swaps picture and steps. What is not possible is disabled, not hidden. The steps are two sentences and one thing to mind ([moves](../demos/moves/index.tsx), [exercises](../pencil/EXERCISES.md)) |
| **Comments, review, suggested changes** | [reading-and-review](reading-and-review.md) |
| **Two terracotta things meet** (a send button beside Accept) | only one is terracotta at a time: while something is typed, the other becomes `outline` |
| **A switch on the bare desk** | `ToggleGroup` parts that are not chosen are see-through. On the desk, or sticky over cards, put it on a `Paper stock="slip"` |
| **Saving in a button** | swap the icon for `<Spinner />`, keep the words close ("Saving"), set `aria-busy` and ignore clicks. Do not set `disabled`: that turns it dashed, which says "not available" |
| **A list or note to write on** | a sheet with lines and `OnLines`, as in the phone demo ([how](paper.md#words-on-the-lines)) |
| **Deleting a row** of a list on one sheet | `x-strip` on the row: it turns into a strip of paper, slides out and the gap closes. `x-bin` is for things that lie loose on the desk. Toast with Undo, the total soaks in |
| **A list that loads** | `Skeleton` in the shape of the rows, then the rows. Cards drop in on the first visit only |
| **An icon that appears in a button** | reserve its place, or the words jump 8 px: always render it, `className="invisible"` until needed |
| **A search or filter in the address** | keep it in the URL so Back works; the current choice is yellow in a `ToggleGroup` |

## Every state of a screen

| State | Looks like |
|---|---|
| First run | `Empty` with Stubby `wave` or `point`, one `Arrow` with `pointAt` the add button |
| Loading | `Skeleton`, never a gray shimmer |
| Working | the button's own `Spinner`; `aria-busy`, not `disabled` |
| Nothing found | Stubby `search`, the query quoted, a clear button |
| All done | ticked, struck, tally complete, Stubby `celebrate`, confetti once |
| Offline | dashed outlines on what will not work, `SyncNote` |
| Failed | red pencil in place; `Alert variant="destructive"` at the top of the card if it is the whole form |
| Read-only | printed text, no boxes |
| Locked | dashed box and a word: "Locked by your admin" |

## By kind of app

| App | Paper and parts | Flourishes to use |
|---|---|---|
| Tasks, planner | index cards, `DayStrip`, `CheckRow`, `kanban-board` | hatched past, written ticks, tally of done, pins on what is active |
| Habits, health | graph, `HabitGrid`, `Rating` suns for mood | streak in tallies, circled record, hatch for a missed day (no red), a dot (`rest`) for a day off on purpose |
| Fitness, sport, practice | `ProgressLoop` as rest timer, `Receipt` for a session, graph, the exercise icons, the [training demo](../demos/training/index.tsx) | records circled, tallies for sets, done sets struck, a stamp at the end, things with weight that dip |
| Notes, writing, research | the [writing demo](../demos/writing/index.tsx), `Notebook`, `notes-app`, `Annotate`, `Asterisk` for sources | marks as tools, ribbon bookmarks, margin callouts |
| Money | ledger, receipt, `dashboard-finance` | totals circled, budgets as pencil bars, PAID stamp, savings as stamps stuck in a book; calm on the lists, an entrance on the page, one celebration when a goal is reached |
| Chat, AI assistant | `chat-app`, `PromptInput`, `Attachment`, `CodeBlock` | blue is you, writing pencil, soaking words, tool notes in graphite |
| Shop, booking | label tags, tickets, `checkout-01` | struck price, circled total, ticket as confirmation |
| Learning, flashcards | `FlipCard`, `IndexCard`, sticker rewards | flag per subject, tally of right answers, rosette at the end |
| Records, CRM, admin | table, index cards, `Folder` | flag per status, highlighter for chosen rows, stamps for final states |
| Field work, checklists | `Clipboard`, `SignaturePad` | ticks, signature, RECEIVED stamp |
| Files | `file-explorer`, `Dropzone` | folder tabs, traced uploads |
| Family, travel, memories | polaroids, corkboard, envelope | tape, captions in script, a stamp for each trip |
| Settings | punched `Page`, `settings-*` | one live preview, flags on groups |

## Performance

- Cut paper, `Item`, `Table`, `Skeleton` and sticky notes cost no SVG. Use them for long lists.
- Drawn edges, curls and marks cost one SVG each. Keep to about 40 per view, and draw them only for visible rows.
- Virtualize lists above about 200 rows. Give each row a stable `seed` (its id), so its hand does not change as it is recycled.
- `InkProvider` once at the root. The default `tier="lo"` is right for apps.

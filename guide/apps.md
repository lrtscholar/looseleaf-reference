# Apps: phone, desktop, dashboard

A Looseleaf app is a desk with the current page on it. Navigation is a pad you keep to hand. Everything you make in the app is a piece of paper with a history: ticked, struck, stamped, filed.

Working examples built only from this guide are in [demos/](../demos): [phone](../demos/phone/index.tsx), [desktop dashboard](../demos/dashboard/index.tsx). Pictures: [phone](../screens/demos/phone.jpg), [the same app on a desktop](../screens/demos/phone-desktop.jpg), [dashboard](../screens/demos/dashboard.jpg).

## Phone shell

```tsx
<div className="ll-desk min-h-dvh overflow-x-clip pb-28">
  <AppBar title="Today" subtitle="Thursday 17 September" actions={<Button variant="ghost" size="icon" aria-label="Search"><Icon name="search" /></Button>} />
  <main className="grid gap-5 px-5 pt-5"> ...cards... </main>
  <AddButton label="Add a task" className="fixed end-4 bottom-24 z-40" />
  <TabBar>
    <TabBarItem asChild active icon={<Icon name="house" />}><Link to="/">Today</Link></TabBarItem>
    ...three to five
  </TabBar>
</div>
```

- `AppBar`, `TabBar`, `AddButton`, `DayStrip`, `CheckRow`, `HabitGrid`, `StatSlip`, `Timeline`, `EdgeFlag`, `SyncNote` are in [extras](../extras/README.md). The original has no phone navigation, so use these rather than inventing one.
- Desk shows as a 20 px gutter (`px-5`) and between cards. A reading or form screen may be one full sheet instead (see `login-05`).
- Flags stick out 15 px. A 20 px gutter holds them; at 16 or less they are cut off.
- Put `overflow-x-clip` on the root: torn bars bleed a few pixels past the edge.
- Touch targets are 44 px. Buttons default to 36, so give the main ones `size="lg"` or `min-h-11`.
- Inputs at 16 px or more, or iOS zooms.
- `Stepper` buttons are 30 px: `className="h-11 [&_button]:size-11"`. Checkboxes and switches are small on purpose, so make the whole row the target (`CheckRow` does).
- `<Toaster position="top-center" />`, once at the root. Bottom positions cover the tab bar.
- One terracotta thing per screen: either the `AddButton` or a button, not both.

## Which part for which phone need

| Need | Use |
|---|---|
| Main places | `TabBar` |
| Page title and actions | `AppBar` |
| List | `Item` in an `ItemGroup` on one card; `IndexCard` with flags when each is a thing with content |
| Details | a new full sheet; `Drawer` for a quick look |
| Add or edit something small | `Drawer`, keyboard-safe, with the main button at its foot |
| Choose from many | `NativeSelect` |
| Row actions | a visible `...` button that opens a `Drawer` or `DropdownMenu`; swipe is only a shortcut |
| Date | `DayStrip`, then `Calendar` in a `Drawer` |
| Tell | `toast` at the top, so it does not cover the tab bar |
| Offline | `SyncNote`, and Stubby `unplug` when there is nothing to show |
| Pull to refresh, loading | `Skeleton` in the shape of the list |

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

## Every state of a screen

| State | Looks like |
|---|---|
| First run | `Empty` with Stubby `wave` or `point`, one `Arrow` with `pointAt` the add button |
| Loading | `Skeleton`, never a gray shimmer |
| Working | the button's own `Spinner`; `aria-busy` |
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
| Habits, health | graph, `HabitGrid`, `Rating` suns for mood | streak in tallies, circled record, hatch for a missed day (no red) |
| Notes, writing, research | `Notebook`, `notes-app`, `Annotate`, `Asterisk` for sources | marks as tools, ribbon bookmarks, margin callouts |
| Money | ledger, receipt, `dashboard-finance` | totals circled, budgets as pencil bars, PAID stamp; calm density |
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

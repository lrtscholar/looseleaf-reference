# First build: the details, the motion, the code

With [AGENTS.md](../AGENTS.md) this is all you read before you start, plus one example. It holds the two things that builds usually miss, **small details** and **movement**, and the code to get both. Read it to the end.

![Ticks, hatched days, flags, tallies, circled totals and more](../screens/boards/flourishes.jpg)

## 1. State is drawn the way a person marks paper

This is what separates Looseleaf from a beige theme. Use every row whose moment your screen has, and at least three of them.

| The moment | How it is drawn | Code |
|---|---|---|
| **Days: over, today, chosen** | over is hatched in pencil and the hatching stops at today; today has a short blue underline; chosen is circled; several days are one yellow swipe | `DayStrip` (extras), `<Calendar disabled={{ before: today }}>` |
| **A category** | a colored flag sticks out of the card's far edge, the same color everywhere, and a word says it too | `<IndexCard flag="sky">`, `EdgeFlag` (extras) |
| **The best, the total, what is due** | circled, perhaps with a few words and an arrow | `Circled`, `<ReceiptTotal circled>`, `annotations` on charts |
| **A small count** | tally strokes, the fifth across | `<Tally count={7} />`, `TallyUp` (extras) when it grows |
| **Done** | the tick is written, then red pencil goes through the words. Never faded | `CheckRow` (extras), `<StickyNote done>` |
| **In progress** | pinned; what waits lies loose | `fastener="pin"` on that one |
| **You are here** | yellow swipe, a blue bar or bracket, and the icon colored in; the open tab stands taller | `TabBar`, `Sidebar` with `isActive`, `Tabs` |
| **Not available** | dashed pencil, or hatched; a word says why | built in to `disabled` |
| **Wrong** | red pencil, "!", a wavy line | `aria-invalid` (`invalid` on `DatePicker`) with `FieldError`, form `noValidate` |
| **Yours** | what people typed is blue, what the app printed is black | built in |
| **It was, it is** | the old price or word is struck and stays readable | `Strike` |
| **Added up** | a till receipt with pinked ends | `Receipt` |
| **Decided** | a stamp over the sheet's edge | `Stamp`, `StampButton` |
| **Kept** | a cloth ribbon; before that its dashed ghost | `Bookmark` |
| **Written down** | words stand on the printed lines | `OnLines` (extras), `x-on-rule` for a row with its own line |

Then make the paper believable: one or two sheets taped, clipped or pinned and the rest lying loose; something that crosses a sheet's edge; a small graphite filing note with a true number (`no. 0042`, `kept since March`). And one marked word in the title. Copy is short, exact and sounds like a person: "Three letters are waiting".

## 2. Seven movements

A screen that has the moment has the movement. Looks finished but sits still: that is the most common failure.

| Moment | Movement | Code |
|---|---|---|
| **The screen opens** | the title's mark is drawn, then the cards drop, one after another. Once per visit | `<Underline animate>day</Underline>` and `<Reveal effect="drop" stagger={0.07} className="grid gap-4">` around the cards |
| **Something is finished** | tick, strike, and the count is rewritten. Better still: one drawing on the screen grows with each one done | `CheckRow`, `<FreshNumber value={left} />`, `<TallyUp count={done} />` |
| **The last one, a goal** | confetti from the thing that did it, or a stamp | `onCheckedChange={(c, row) => c && last && confetti({ origin: row })}` |
| **Something new** | the new row or note is tossed in; words soak in; a toast lands | `className={n.id === added ? "animate-toss" : undefined}`, `toast.success("Saved")` |
| **Something leaves** | it goes somewhere: slides out as a strip, drops off the desk, is laid on a pile | `x-strip` (row), `x-bin` (loose sheet), `x-file` (pile) on it (`x-strip` needs its height in `style={{ "--h": "90px" }}` if the row is over 72 px), and change the data in `onAnimationEnd` when `e.animationName` matches; Undo in the toast |
| **A value changes** | the pen carries on from where it was | `Progress`, `ProgressLoop`, `FreshNumber` |
| **Waiting** | something is being drawn | `Spinner` in the button with `aria-busy`, `Skeleton`, `TypingIndicator` |

![The phone demo opening: title drawn, cards dropping one after another](../screens/motion/phone-opens.jpg)

1. Paper drops, loose notes are tossed, ink soaks, a pen draws. Nothing zooms, spins, bounces twice or glows.
2. Arriving is drawn and takes its time, leaving is quick.
3. Words never slide or scale by themselves; they ride on their paper.
4. One thing at most keeps moving, only while it is true.

**Traps.** Marks (`Underline`, `Circled`, `Strike`, `Highlight`, `Tally`, `Callout` ...) stand still without `animate`. Hover, press, focus, menus, dialogs, tabs and switches already move: leave them alone. In your own CSS write times as `calc(var(--ll-dur-drop) * 1)`, so reduced motion reaches them. All the rest: [animation](animation.md).

## 3. Put it in a project

```bash
git clone --depth 1 https://github.com/lrtscholar/looseleaf-reference
npm create vite@latest my-app -- --template react-ts          # if there is no app yet
node looseleaf-reference/tools/add-to-app.mjs ./my-app         # copies everything, then prints the npm install line and the steps
cd looseleaf-reference && npm install                          # once, for the screenshot and check tools
```

Follow the steps it prints. `src/index.css` is two lines, `@import "./styles/looseleaf.css"; @import "./styles/looseleaf-fixes.css";`. The `@/*` alias goes in `vite.config.ts` and in `tsconfig.app.json`. Trouble, Next.js or one component by URL: [setup](setup.md).

## 4. An app screen

```tsx
<InkProvider textures={["linen"]}>        {/* @/lib/ink/react: once, in main.tsx */}
  <PictureStyle>                          {/* @/components/pencil/picture: Blend icons */}
    <TooltipProvider>                     {/* @/components/ui/tooltip */}
      <div className="ll-desk min-h-dvh overflow-x-clip pb-28">
        <AppBar title={<Underline animate>Today</Underline>} subtitle="Thursday 17 September" />
        <Reveal effect="drop" stagger={0.07} className="grid gap-5 px-5 pt-5">
          <Card stock="index-card" rules="index" className="relative px-5 pt-0 pb-4">
            <EdgeFlag tone="sky" top={12} />
            <OnLines>
              <h2 className="font-script text-[26px] font-bold">Home</h2>
              <CheckRow checked={done} detail="Friday, after four" onCheckedChange={setDone}>Book the train</CheckRow>
            </OnLines>
          </Card>
        </Reveal>
        <TabBar className="md:hidden">
          <TabBarItem asChild active icon={<Picture name="home" size={28} coloured />}><Link to="/">Today</Link></TabBarItem>
          <TabBarItem asChild icon={<Picture name="calendar" size={28} coloured={false} />}><Link to="/week">Week</Link></TabBarItem>
        </TabBar>
      </div>
      <Toaster position="top-center" />   {/* @/components/ui/sonner: once, at the root */}
    </TooltipProvider>
  </PictureStyle>
</InkProvider>
```

- **Phone:** 20 px desk gutter (`px-5`), so flags are not cut off. Targets 44 px: `size="lg"` or `min-h-11` on buttons, `h-11` on fields. Text in fields 16 px.
- **From `md` up:** `TabBar`, `AppBar` and `AddButton` are `md:hidden`; a `Sidebar` pad with the same places, a script heading on the desk and an ordinary button take over; cards in two or three columns with `items-start`.
- **A detail page:** back arrow and name, then what it looks like on a different paper (`Polaroid`, `IndexCard`, `Receipt`), then the one thing to do now, then its history as a `Timeline`.
- **Getting around:** three to five places are a `TabBar`; a thing inside a thing is `ScreenStack`; parts of one thing are `DividerTabs`; a map with a list is `PullSheet`; steps in order are `Trail`. Back closes the last thing opened. Choose in [navigation](navigation.md) if you need more than tabs.
- **Every state:** nothing yet and nothing found (`Empty` with Stubby), loading (`Skeleton`), failed (red pencil and a way to try again), offline (`SyncNote`), all done (Stubby `celebrate`).

## 5. Names that are easy to get wrong

Ours are in `@/components/extras/<name>`: AppBar, TabBar, AddButton, DayStrip, CheckRow, EdgeFlag, OnLines, StatSlip, Timeline, FreshNumber, TallyUp, ProgressLoop, WriteOn, SyncNote, the navigation pieces and fifteen [charts](charts.md). All others are in `@/components/ui/<name>`.

- **Titles are plain divs** in Card, IndexCard, Item, StickyNote, Ticket, Alert and Empty: put a real `h2` inside. `PageTitle`, Dialog, Drawer and Sheet titles are headings.
- `Card`, `Page`, `Paper`: `stock` is the material, `rules` the printed lines, `tape` is `"corner"`, `"top"` or `"both"`, `fastener` is `"pin"`, `"clip"` ..., `tilt={false}` for tables. `stock="graph"` prints no grid without `rules="graph"`; a grid is for figures, so leave it off under words and charts.
- `StickyNote` takes `color`, not `tone`. `Callout` takes `direction`, `Arrow` takes `pointAt`. `Reveal` counts in seconds, `delay` on marks in milliseconds.
- `Progress` and charts are terracotta by default: give them another `tone` beside a terracotta button.
- `Circled` bleeds 8 px and stretches in a flex box: wrap it in a `<p>`.
- `ToggleGroup type="single"` can be cleared: ignore an empty value. On the bare desk put it on a `Paper stock="slip"`.
- A wrong icon name compiles and draws a boxed question mark: `node <this repo>/tools/names.mjs plant` finds names by meaning, `--check src` tests them.

**Before you use any other component**, read the "Must know" part at the top of `components/<name>.md`, or its line in [QUICK](../components/QUICK.md). Ten seconds, and it saves a wrong guess.

## 6. Now open one example

Look at its picture, then read its main file. Start from its code.

| You are making | Example |
|---|---|
| a phone app, planner, tracker | [phone](../demos/phone/index.tsx) ([picture](../screens/demos/phone.jpg)): one file, becomes a desktop app |
| things with a page and a history each | [plants](../demos/plants/app.tsx) ([picture](../screens/demos/plants.jpg)) |
| sheets, maps, tickets, a player | [trip](../demos/trip/index.tsx) ([picture](../screens/demos/trip.jpg)), [listen](../demos/listen/index.tsx) |
| a session with a timer, exercise | [training](../demos/training/index.tsx), [workout](../demos/workout/index.tsx) ([picture](../screens/pencil/workout.jpg)), [moves](../demos/moves/index.tsx) ([picture](../screens/demos/moves.jpg)) |
| a course, a game, cards to learn | [norsk](../demos/norsk/index.tsx), [flashcards](../demos/flashcards/App.tsx) |
| places in a drawing, work to do round them | [garden](../demos/garden/index.tsx) ([picture](../screens/demos/garden.jpg)) |
| a form, one question at a time | [checkin](../demos/checkin/index.tsx) |
| a back office with tables and states | [bakery](../demos/bakery/App.tsx) ([picture](../screens/demos/bakery.jpg)) |
| a desktop tool, writing and review | [fieldwork](../demos/fieldwork/index.tsx), [writing](../demos/writing/index.tsx) |
| figures and surveys | [dashboard](../demos/dashboard/index.tsx), [charts](../demos/charts/index.tsx) |
| a website with a booking form | [pottery](../demos/pottery/App.tsx) ([picture](../screens/demos/pottery.jpg)) |
| a page without React | [street party](../demos/street-party/index.html) ([picture](../screens/demos/street-party.jpg)) |

Then make the mockups ([AGENTS.md, section 2](../AGENTS.md#2-show-mockups-before-you-build)).

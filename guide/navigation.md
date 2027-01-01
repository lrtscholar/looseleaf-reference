# Moving around in an app

Look this up when you decide how people get from one place to the next. Every way below works in a demo you can copy. Pick by the question in the first column, then open that demo.

| People need to | Use | Copy from |
|---|---|---|
| go between the 3 to 5 main places | `TabBar`; from `md` up a `Sidebar` pad | [phone](../demos/phone/index.tsx) |
| open a thing, then something inside it, and come back | `ScreenStack` | [trip](../demos/trip/index.tsx), [listen](../demos/listen/index.tsx) |
| switch between parts of **one** thing: days, chapters, rooms | `DividerTabs` | [trip](../demos/trip/index.tsx) |
| use a map or picture and a list about it together | `PullSheet` | [trip](../demos/trip/index.tsx) |
| press places in a drawing | `Hotspot` | [trip](../demos/trip/index.tsx) (map) |
| walk into a drawing that is the menu | `WalkIn` with `Hotspot`s | [house](../demos/house/index.tsx), [garden](../demos/garden/index.tsx) |
| go from one straight to the next of its kind | `NextPrev` | [garden](../demos/garden/place.tsx) |
| keep something running while they look elsewhere | a bar above the tabs that opens into a full screen | [listen](../demos/listen/index.tsx) |
| follow a programme in order | `Trail` | [norsk](../demos/norsk/index.tsx) |
| be led through a job, step by step, and stop halfway | a full screen with `StepStrip`, each step kept when it is done | [garden](../demos/garden/job.tsx) |
| do one thing without distraction | a full screen without tabs, whose cross asks first | [lesson](../demos/norsk/lesson.tsx) |
| answer questions one by one | `StepStrip`, one question per screen | [checkin](../demos/checkin/index.tsx) |
| do something to a row quickly | `SwipeRow`, with the same behind a visible "..." | [listen](../demos/listen/index.tsx) |
| add one of several things | `FanButton` | [garden](../demos/garden/index.tsx) |
| work at a desk with many things open | `useOpenSheets`, `SheetTabs`: tree, tabs, back and forward, Ctrl K, two sheets side by side | [fieldwork](../demos/fieldwork/index.tsx) |

![The pieces, each working](../screens/extras/navigation.jpg)

They are all in [extras](../extras/README.md); their shortest code is in [examples/navigation.tsx](../extras/examples/navigation.tsx).

## Rules that hold for all of them

1. **Paper says where you are.** Deeper lies on top, beside is a divider, over a map is a torn sheet. Do not use two of these for the same step.
2. **Back does one thing.** The arrow, Escape and the phone's own Back undo the last move, and never close something that cannot be seen. `useScreens` does it: [below](#back-tabs-and-history). Pressing the current tab again goes to its first screen.
3. **Nothing is lost.** Sheets below keep their scroll and half-filled fields; tabs keep what is open in them. Half-done work is kept as it is made, or Back asks first.
4. **The focus goes along.** It moves to what opened and returns to what was pressed. The pieces do this; a screen of your own must too.
5. **A gesture is a shortcut.** Everything that can be dragged or swiped also has a button and a key.
6. **Here is yellow, done is green, yours is blue.** To come is dashed. The terracotta thing is the next step, not the place.
7. **Say it in words too.** A picture, a room or a stop has its name beside it, a strip has "3 of 6".

## Back, tabs and history

One `useScreens` for the whole app. It holds the tab and the sheets that lie open in each tab, and makes every move a step for the phone's own Back.

```tsx
const nav = useScreens({ name: "list" }, { history: true, tab: "home" })

<TabBarItem asChild active={nav.tab === "home"} icon={<Picture name="home" size={28} coloured={nav.tab === "home"} />}>
  <button type="button" onClick={() => (nav.tab === "home" ? nav.home() : nav.setTab("home"))}>Today</button>
</TabBarItem>
<ScreenStack nav={nav}>{(s) => (s.name === "task" ? <Task id={s.param!} nav={nav} /> : <List tab={nav.tab} nav={nav} />)}</ScreenStack>
```

| Call | Does | Back then |
|---|---|---|
| `nav.push("task", id)` | a sheet on top; a third argument names another tab | closes it |
| `nav.swap("task", id)` | the next one in the same place | goes where it would have gone before |
| `nav.open([{ name: "task", param: id }], "home")` | replaces the whole pile: from a search, a message, a note that leads somewhere | returns to where the person was |
| `nav.setTab("home")` | another tab; its own pile is still there | if sheets lay open in the tab you left: returns to them. If not: leaves as before |
| `nav.home()` | the bare first screen of this tab | as before the sheets |
| `nav.hold.current = () => setAsk(true)` | while work would be lost, every way back asks first. `nav.leave()` goes anyway | asks ([lesson](../demos/norsk/lesson.tsx)) |

- **Without `ScreenStack`** (house, garden) draw `nav.top` in your own way and move the focus yourself.
- **Two tabs in sight at once** on a wide screen: then the second one is not a place you went to. Keep it in plain state and give the stack its tab, `<ScreenStack nav={nav} tab="book">` ([trip](../demos/trip/index.tsx)). The same for a player that lies beside the list when wide and covers it on a phone ([listen](../demos/listen/index.tsx)).
- **Do not hide the bar at the top** when a sheet opens: everything below jumps.
- **Addresses** to share or reload need your router. Then take the screen from the router, keep `ScreenStack` for the look, and keep these rules.

## Many things open, two side by side

For tools where people compare and jump about ([fieldwork](../demos/fieldwork/index.tsx)). `useOpenSheets("talk:marit")` holds the tabs, both sides and the way back; Back restores the pair.

- **One side is in hand.** Its tab is yellow and so is its heading. The tab of the other is underlined in blue. Keys, search and links act on the side in hand, and a link opens on its own side. Shift or "Open beside" opens it next to that.
- **The sheet decides its layout, not the window**: `@container/sheet` on the paper, then `@3xl/sheet:grid-cols-2` inside. With `md:` a sheet of 400 px gets a desktop layout.
- **Ctrl K starts with what was in hand lately**, then everything, then words inside things.
- **Many tabs** scroll sideways. Delete closes one; the cross is for the mouse.
- **Pad or Sidebar?** A list of places that folds and works on phones by itself: `Sidebar`. A tree, or anything you build yourself: `Paper as="aside" stock="pad"` with a binder clip, and a `Sheet` on the phone. `Sidebar` turns into a drawer under 768 px; if you show pad, drawing and detail at once, wait until `lg` and choose the shell in code ([garden](../demos/garden/index.tsx)).

## What happens, action by action

Time runs from left to right. These movements are built in.

**ScreenStack.** Press a row: its sheet slides over the pile, and the edge of the one below stays in sight at the left.

![](../screens/motion/nav-stack.jpg)

| Action | Answer |
|---|---|
| press a row | the sheet arrives, heading focused |
| drag from the left edge | the sheet follows the finger; past a third it goes, before that it falls back |
| Back, Escape, browser Back | the top sheet leaves, focus returns to the row |
| `nav.swap` | something else in the same place, not deeper: the next message |
| `nav.home` | all sheets leave at once |
| another tab and back | the pile lies as it was left, scrolled to the same place |

**DividerTabs.** The leaf turns over its edge and the chosen divider joins the page. Arrow keys and a swipe do the same. Draw the page from the value you are given, `{(part) => ...}`, so that the turning leaf keeps its old words.

![](../screens/motion/nav-dividers.jpg)

**PullSheet.** Pulled by its grip it stops at a strip, half or nearly all; a quick flick goes one further. The map behind stays usable. Press the grip, or use the arrow keys, for the next height.

![](../screens/motion/nav-pull.jpg)

**SwipeRow.** Colored notes lie under the row. Pulled past half, the first one does its work; less, and it stays open to be pressed. Give an Undo.

![](../screens/motion/nav-swipe.jpg)

**FanButton.** The plus turns into a cross and sticky notes are tossed up, with felt icons. Escape or a press beside them puts them away; a drawer opened from a note returns the focus to the button.

![](../screens/motion/nav-fan.jpg)

**Trail.** When `done` grows the next stop scrolls into sight, the pen walks there, then rings it. A locked stop says what opens it.

![](../screens/motion/nav-trail.jpg)

**A bar that opens into a screen** (listen). The cassette itself flies from the bar into the player, so people see that it is the same thing. Drag down, the arrow or Escape puts it back.

![](../screens/motion/nav-player.jpg)

**A drawing as the menu** (house, in the [colored-pencil style](../pencil/GUIDE.md)). A lit room is colored in, a dark one is lines, so the menu is the overview too. Press a room and `WalkIn` moves the camera; lamps can be pressed where they stand, and the doors lead next door.

![](../screens/motion/nav-house.jpg)

**NextPrev.** Both buttons say where they lead, the middle says "3 of 6". The next page comes in from its side. Arrow keys and a swipe do the same. Use it with `nav.swap`, so that Back still leads to the list.

![](../screens/motion/nav-next.jpg)

**Something laid in its place** (norsk). A slip slides from the heap to the ruled line; pressed there, it goes back.

![](../screens/motion/nav-slips.jpg)

## Seven apps, seven ways

| | |
|---|---|
| **[trip](../demos/trip/index.tsx)**, Looseleaf. A notebook with a divider for each day, a drawn map under a pull-up sheet, tickets in a wallet. From `md` two sides at once | ![](../screens/demos/trip.jpg) |
| **[listen](../demos/listen/index.tsx)**, Looseleaf. Tabs, a shelf that opens into stacked sheets, a bar that becomes the player, search that takes the title's place, a list to reorder by hand or key | ![](../screens/demos/listen.jpg) |
| **[fieldwork](../demos/fieldwork/index.tsx)**, Looseleaf for the desktop. Everything by mouse and by key; on a phone the pad slides in and the tools lie under the thumb | ![](../screens/demos/fieldwork.jpg) |
| **[house](../demos/house/index.tsx)**, colored pencil. The drawing is the menu and shows what is on | ![](../screens/demos/house.jpg) |
| **[garden](../demos/garden/index.tsx)**, Blend, made by an agent from this guide. A drawing that shows what needs doing, next and previous, a job in seven steps, a diary for three people | ![](../screens/demos/garden.jpg) |
| **[norsk](../demos/norsk/index.tsx)**, colored pencil. A trail of lessons; choose, connect by drawing a line, lay out a sentence | ![](../screens/demos/norsk.jpg) |
| **[checkin](../demos/checkin/index.tsx)**, colored pencil, for a tablet on a counter. Questions that depend on the last answer; each line on the clipboard leads back to its question; it clears itself when nobody is there | ![](../screens/demos/checkin.jpg) |

## Parts of these worth taking

- **Go anywhere**: Ctrl or Cmd K over places *and* contents ([fieldwork](../demos/fieldwork/index.tsx), `CommandDialog`). Always with a visible button.
- **Keys**: a `?` list, single letters only when no field is focused, each key shown on its button with `Kbd`.
- **A note that leads somewhere**: a sticky "The fridge has been open for three minutes" opens the kitchen (house).
- **Going on by itself**: a picture answer is ringed in blue for 0.6 s, then the next question comes (checkin). Not for anything that cannot be undone.
- **A cross that asks** only when there is work to lose ([lesson](../demos/norsk/lesson.tsx)).
- **A wide screen shows two places at once**: list and detail, days and map, house and room. Same state, no second version.
- **Pictures as choices**: a radio group of pictures, the chosen one on yellow, arrow keys walk ([garden](../demos/garden/write.tsx)).
- **Your own map, house or machine**: with the pen in code ([map-ink.ts](../demos/trip/map-ink.ts), [draw-your-own](draw-your-own.md)) or in colored pencil ([house.js](../demos/house/art/house.js), [pencil guide](../pencil/GUIDE.md#5-draw-a-new-one)).

## A drawing with places in it

Two ways to get the drawing. **Generated in one piece, then cut** looks best when there are plants, tools or anything else with a shape of its own, because everything comes from one hand ([how, with the prompts](../pencil/GUIDE.md#have-it-generated)). **In code** suits rooms, floors and boxes, and needs no image model.

1. **Write the places down first**: `{ id, name, box }`. The `Hotspot`s and the camera read this list, in percent. In code, draw on the same 64 grid (times 100/64); for a generated drawing, [from_image.py](../pencil/tools/from_image.py) prints the boxes.
2. **Lay the ground once**: walls, floor, paths. In code that is [house.js](../demos/house/art/house.js), with `weight: 0.42`, `tags: ["scene", "topic"]`, `--size 1100` to `1400`. Generated, it is the whole colored drawing ([garden.tsx](../demos/garden/garden.tsx)).
3. **Every place or thing is a picture of its own** on top, in percent. So each can be colored, pressed or moved. Do not mix hands: a finely drawn shed beside plain boxes shows at once.
4. **Show a state by color.** `coloured={false}` turns it into its line drawing, `true` colors it in again. Draw the places from back to front, so that leaves cover the bed behind them.
5. **Names** lie on small labels of card at 14 px or more, also when the drawing is 340 px wide. Six to nine places fit on a phone.
6. Say the same in words below or beside it: what is on, what needs doing.

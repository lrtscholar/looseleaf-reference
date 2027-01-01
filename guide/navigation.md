# Moving around in an app

Look this up when you decide how people get from one place to the next. Every way below works in a demo you can copy. Pick by the question in the first column, then open that demo.

| People need to | Use | Copy from |
|---|---|---|
| go between the 3 to 5 main places | `TabBar`; from `md` up a `Sidebar` pad | [phone](../demos/phone/index.tsx) |
| open a thing, then something inside it, and come back | `ScreenStack` | [trip](../demos/trip/index.tsx), [listen](../demos/listen/index.tsx) |
| switch between parts of **one** thing: days, chapters, rooms | `DividerTabs` | [trip](../demos/trip/index.tsx) |
| use a map or picture and a list about it together | `PullSheet` | [trip](../demos/trip/index.tsx) |
| press places in a drawing | `Hotspot` | [trip](../demos/trip/index.tsx) (map), [house](../demos/house/index.tsx) (rooms) |
| keep something running while they look elsewhere | a bar above the tabs that opens into a full screen | [listen](../demos/listen/index.tsx) |
| follow a programme in order | `Trail` | [norsk](../demos/norsk/index.tsx) |
| do one thing without distraction | a full screen without tabs, whose cross asks first | [lesson](../demos/norsk/lesson.tsx) |
| answer questions one by one | `StepStrip`, one question per screen | [checkin](../demos/checkin/index.tsx) |
| do something to a row quickly | `SwipeRow`, with the same behind a visible "..." | [listen](../demos/listen/index.tsx) |
| add one of several things | `FanButton` | [board](../extras/examples/navigation.tsx) |
| work at a desk with many things open | tree, open tabs, back and forward, Ctrl K, two sheets side by side | [fieldwork](../demos/fieldwork/index.tsx) |

![All eight pieces, working](../screens/extras/navigation.jpg)

All eight are in [extras](../extras/README.md); their shortest code is in [examples/navigation.tsx](../extras/examples/navigation.tsx).

## Rules that hold for all of them

1. **Paper says where you are.** Deeper lies on top, beside is a divider, over a map is a torn sheet. Do not use two of these for the same step.
2. **Back does one thing.** The arrow, Escape and the phone's own Back close the last thing opened: `useScreens(first, { history: true })`. Pressing the current tab again goes to its first screen.
3. **Nothing is lost.** Sheets below keep their scroll and half-filled fields; tabs keep what is open in them.
4. **The focus goes along.** It moves to what opened and returns to what was pressed. The pieces do this; a screen of your own must too.
5. **A gesture is a shortcut.** Everything that can be dragged or swiped also has a button and a key.
6. **Here is yellow, done is green, yours is blue.** To come is dashed. The terracotta thing is the next step, not the place.
7. **Say it in words too.** A picture, a room or a stop has its name beside it, a strip has "3 of 6".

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

**DividerTabs.** The leaf turns over its edge and the chosen divider joins the page. Arrow keys and a swipe do the same. Draw the page from the value you are given, `{(part) => ...}`, so that the turning leaf keeps its old words.

![](../screens/motion/nav-dividers.jpg)

**PullSheet.** Pulled by its grip it stops at a strip, half or nearly all; a quick flick goes one further. The map behind stays usable. Press the grip, or use the arrow keys, for the next height.

![](../screens/motion/nav-pull.jpg)

**SwipeRow.** Colored notes lie under the row. Pulled past half, the first one does its work; less, and it stays open to be pressed. Give an Undo.

![](../screens/motion/nav-swipe.jpg)

**FanButton.** The plus turns into a cross and sticky notes are tossed up. Escape or a press beside them puts them away.

![](../screens/motion/nav-fan.jpg)

**Trail.** When `done` grows the pen walks the next piece, then rings the next stop. A locked stop says what opens it.

![](../screens/motion/nav-trail.jpg)

**A bar that opens into a screen** (listen). The cassette itself flies from the bar into the player, so people see that it is the same thing. Drag down, the arrow or Escape puts it back.

![](../screens/motion/nav-player.jpg)

**A drawing as the menu** (house, in the [colored-pencil style](../pencil/GUIDE.md)). A lit room is colored in, a dark one is lines, so the menu is the overview too. Press a room and the camera walks in; lamps can be pressed where they stand, and the doors lead next door.

![](../screens/motion/nav-house.jpg)

**Something laid in its place** (norsk). A slip slides from the heap to the ruled line; pressed there, it goes back.

![](../screens/motion/nav-slips.jpg)

## Six apps, six ways

| | |
|---|---|
| **[trip](../demos/trip/index.tsx)**, Looseleaf. A notebook with a divider for each day, a drawn map under a pull-up sheet, tickets in a wallet. From `md` two sides at once | ![](../screens/demos/trip.jpg) |
| **[listen](../demos/listen/index.tsx)**, Looseleaf. Tabs, a shelf that opens into stacked sheets, a bar that becomes the player, search that takes the title's place, a list to reorder by hand or key | ![](../screens/demos/listen.jpg) |
| **[fieldwork](../demos/fieldwork/index.tsx)**, Looseleaf for the desktop. Everything by mouse and by key; on a phone the pad slides in and the tools lie under the thumb | ![](../screens/demos/fieldwork.jpg) |
| **[house](../demos/house/index.tsx)**, colored pencil. The drawing is the menu and shows what is on | ![](../screens/demos/house.jpg) |
| **[norsk](../demos/norsk/index.tsx)**, colored pencil. A trail of lessons; choose, connect by drawing a line, lay out a sentence | ![](../screens/demos/norsk.jpg) |
| **[checkin](../demos/checkin/index.tsx)**, colored pencil, for a tablet on a counter. Questions that depend on the last answer; each line on the clipboard leads back to its question; it clears itself when nobody is there | ![](../screens/demos/checkin.jpg) |

## Parts of these worth taking

- **Go anywhere**: Ctrl or Cmd K over places *and* contents ([fieldwork](../demos/fieldwork/index.tsx), `CommandDialog`). Always with a visible button.
- **Keys**: a `?` list, single letters only when no field is focused, each key shown on its button with `Kbd`.
- **A note that leads somewhere**: a sticky "The fridge has been open for three minutes" opens the kitchen (house).
- **Going on by itself**: a picture answer is ringed in blue for 0.6 s, then the next question comes (checkin). Not for anything that cannot be undone.
- **A cross that asks** only when there is work to lose ([lesson](../demos/norsk/lesson.tsx)).
- **A wide screen shows two places at once**: list and detail, days and map, house and room. Same state, no second version.
- **Your own map, house or machine**: with the pen in code ([map-ink.ts](../demos/trip/map-ink.ts), [draw-your-own](draw-your-own.md)) or in colored pencil ([house.js](../demos/house/art/house.js), [pencil guide](../pencil/GUIDE.md#5-draw-a-new-one)). Keep the numbers of the places in one list and use it for both the drawing and the `Hotspot`s.

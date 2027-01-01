# Animation: what moves, when, and the code

Looseleaf is a **moving** design. Screens built from it look finished in a screenshot and dead in the hand without it. Part 1 is also in [first-build](first-build.md), shorter. Look things up in the rest.

![Things arriving: drop, toss, pop, wipe, soak, one after another](../screens/motion/arrivals.jpg)

## 1. The motion every app needs

Seven moments. If a screen has the moment, it has the motion. If it does not, leave it out.

| Moment | Motion | Code |
|---|---|---|
| **The screen opens** | The title's mark draws itself, then the main cards drop in, 60 to 80 ms apart. Once per visit, not on every tab change | `<PageTitle>To<Underline animate>day</Underline></PageTitle>` and `<Reveal effect="drop" stagger={0.07} className="grid gap-4">…cards…</Reveal>` |
| **Something is finished** | The tick is written, then red pencil goes through the words, then the count is rewritten. To make it feel special, let **one drawing on the screen grow** with each one done ([part 7](#7-sequences-worth-copying)) | `CheckRow`, `<FreshNumber value={left} />`, `<TallyUp count={done} />` (extras) |
| **The last one, or a goal** | Confetti from the thing that did it, a stamp, or a drawing that writes itself. One of them, or a stamp with confetti for the very last step of something long | `onCheckedChange={(c, row) => { … if (c && last) confetti({ origin: row }) }}`, `<WriteOn name="gift" size={96} />` |
| **Something new arrives** | A row or note is tossed in, a word soaks in, a toast lands on the pile | `className="animate-toss"` on the new item only, `<MessageText streaming>`, `toast.success("Saved")` |
| **Something leaves** | It goes *somewhere*: onto the pile, under the deck, over the top of the pad, off the desk ([part 4](#4-paper-that-leaves)). Closing and undoing just fade | `className="x-file"`, `x-tuck`, `x-turn-up`, `x-bin` on the thing that goes |
| **A value changes** | The pen carries on from where it was. Nothing jumps and nothing counts up | `Progress`, `ProgressLoop`, `FreshNumber`, `TallyUp` (extras) |
| **The app is waiting** | Something is being drawn: a spiral, a pencil writing dots, hatching | `Spinner`, `TypingIndicator`, `Skeleton` |

![The phone demo opening: title drawn, cards dropping one after another](../screens/motion/phone-opens.jpg)

The [phone demo](../demos/phone/index.tsx) does most of them, the [plant demo](../demos/plants/today.tsx) grows a drawing, and the [flashcard demo](../demos/flashcards/study.tsx) has a movement for every action. Copy from them. Hover, press, focus, menus, dialogs, tabs and switches already move. Do not add to them, and do not turn them off.

**The four laws**
1. **Motion follows the material.** Paper drops, loose notes are tossed, ink soaks, a pen draws. Nothing zooms, bounces twice, spins or glows.
2. **Arriving is slow and drawn, leaving is quick and plain** (90 to 150 ms fade). Doing is celebrated, undoing is not.
3. **Marks move, text does not.** Words never slide, rotate or scale on their own. They ride on their paper (a stamp or sticker that pops counts as paper) or are wiped in by the pen.
4. **One thing may keep moving** per screen, and only while it is true (waiting, live, recording). Everything else plays once and rests.

**The trap:** marks (`Underline`, `Circled`, `Highlight`, `Strike`, `Annotate`, `Tally`, `Callout`, `Arrow`, `Squiggle`, `Bracket`, `Quote`, `Scribble`, `Signature`) are **still by default**. Without `animate` nothing is drawn. Charts are the other way round: they draw themselves unless `animate={false}`.

## 2. The pen: marks that write themselves

![An icon and a doodle being written, a task ticked, marks on a sentence, a signature, a goal loop](../screens/motion/pen.jpg)

```tsx
<Underline animate>back</Underline>
<Annotate type="circle" color="red" animate>margins</Annotate>
<Annotate type="highlight" animate delay={200}>the good bits</Annotate>
<Tally count={7} animate />                        {/* stroke by stroke */}
<Signature animate>Ada Finch</Signature>           {/* the name, then the flourish */}
<Callout animate delay={500}>best day!</Callout>   {/* arrow, then the words */}
```

- They start when they scroll into view and play once. To play again, change `key`.
- `show={false}` hides a mark; turning it on draws it. That is how you mark something in answer to a click: `<Circled animate show={answered}>B</Circled>`.
- `delay` on marks is in **milliseconds**. `delay` and `stagger` on `Reveal`, and `delay` on `WriteOn`, are in **seconds**.
- Several marks in one view: put 200 ms between them, in reading order. A mark over several lines takes 600 ms and 380 more for each further line by itself: **wait that long before you change or remove its words** ([how](reading-and-review.md)).

**Any icon or doodle can be written.** `WriteOn` (extras) draws the strokes in the order a hand would, then colors them in:

```tsx
<WriteOn name="gift" size={96} />               {/* an icon or a doodle, original or your own */}
<WriteOn name="check" size={48} tone="ui" pace={0.8} />
<WriteOn def={myDrawing} label="Three weeks in a row" />
```

At rest, once on a screen: an empty state, a finished goal, a section icon on a website. As a short answer to a tap (the watering can beside the row just watered) as often as people tap. Not for toolbar icons.

## 3. Paper: things that arrive

`Reveal` plays when its content scrolls into view. It leaves content visible when scripts or motion are off, so it is safe on websites.

| `effect` | Looks like | For |
|---|---|---|
| `drop` | falls 26 px, a little crooked, passes its place by 2 px, lies flat (340 ms) | cards, sheets, photos |
| `toss` | comes from the lower right, turning (440 ms) | sticky notes, tickets, new list items, anything loose |
| `pop` | grows from 70% (180 ms) | stickers, stamps, badges, small marks |
| `wipe` | uncovered from the start edge (600 ms) | headings, rules, charts, a row of icons. `nib` shows the pen doing it |
| `soak` | wet ink that dries (520 ms) | sentences, figures, replies |

For something added after a click, use the class on the **new** element, not on the list: `animate-drop`, `animate-toss`, `animate-pop`, `animate-soak`, `animate-wipe`, `animate-sheet-drop`.

```tsx
{notes.map((n) => <StickyNote key={n.id} color="yellow" className={n.id === justAdded ? "animate-toss" : undefined}>…</StickyNote>)}
```

**The screen loads first?** Show `Skeleton`s, then let the real cards drop in place of them, once. On later visits they simply lie there: remember what was seen in a `Set` ([parts.tsx](../demos/bakery/parts.tsx), `Arrive`).

Never put these classes on an element that has its own `rotate` or `translate` through `transform`: wrap it and animate the wrapper.

## 4. Paper that leaves

![A known card: circled in green, lifted, laid on the pile, and the next word is there](../screens/motion/leaves.jpg)

The original only has arrivals. These come with `looseleaf-fixes.css`. Put the class on the thing that goes, and change your data when it has landed:

```tsx
<div className={cn("relative", going === card.id && "x-file")}
     style={{ "--dx": "120px", "--dy": "260px", "--s": 0.2 } as CSSProperties}
     onAnimationEnd={(e) => e.animationName === "x-file" && setCards(rest)}>
```

| Class | What it does | For |
|---|---|---|
| `x-file` | lifted, then laid on a pile elsewhere. `--dx`, `--dy`, `--s` point at the pile (measure both boxes). **The pile must be on the screen**, so make it sticky, or the thing flies away to nowhere | known cards, archive, add to basket |
| `x-tuck` | drawn out sideways, pushed in under the pile | later, not yet, skip |
| `x-turn-up` | the page turns up over the pad. The next one already lies below | next question, next day |
| `x-lift-off`, with `x-away` on the others | taken from the desk towards you | opening one of several |
| `x-bin` | drops off the desk, turning | delete a loose card or note, with Undo in the toast |
| `x-strip` | the row becomes a strip of paper, slides out sideways, the gap closes. `--h` is its height (`72px` if you leave it out) | delete a row from a list on one sheet |

`--wait: calc(var(--ll-dur-draw) * 0.9)` lets a mark be drawn on it first: circle in green, then file. Lock the buttons with `inert` while it goes. One screen to the next needs nothing more: the new cards drop in.

**Changing data when a movement ends.** `animationend` bubbles up from children, so compare first: `e.target === e.currentTarget && e.animationName === "x-file"`. Guard against running twice with a ref. With reduced motion the time is 0 and the event still comes, so the same code works. For a movement you start with a timer instead, use 0 when `useReducedMotion()` is true. `delay` for a class such as `animate-pop`: `style={{ animationDelay: "calc(var(--ll-motion) * 300ms)" }}`.

## 5. Overlays and waiting (built in)

![A dialog landing, a toast being tossed in, a spinner and a typing pencil](../screens/motion/overlays.jpg)

| Piece | In | Out |
|---|---|---|
| `Dialog`, `AlertDialog` | gray wash fades up, the sheet drops 14 px, turned 1.2°, and settles (300 ms). On phones it rises from the bottom | 150 ms fade |
| `Drawer` | torn sheet slides up (500 ms), can be dragged down | slides |
| `Sheet` | bound page slides in from its edge | slides back |
| `Popover`, `Select`, menus, `Tooltip` | 95% to full size, 8 px from the trigger (180 ms) | quick fade |
| `toast()` | tossed onto the pile, which spreads on hover (440 ms) | swept aside |
| `Accordion`, `Collapsible` | opens over 300 ms, the brace is written beside it | closes |
| `Spinner` | a spiral is drawn, wiped and drawn again (1.2 s). It never turns | |
| `TypingIndicator` | a small pencil writes the dots | |
| `Skeleton` | hatching that shifts between drawings | the real thing replaces it, no fade |
| `Progress` without `value` | a scribble slides along | |

## 6. Objects with a movement of their own

Each is a small event. Use one where its meaning is true.

| Object | What happens | Use it for |
|---|---|---|
| `StampButton` | presses down, leaves an uneven mark with the date | approve, pay, void |
| `Polaroid` with `develop` | the picture comes up from blank cream | photos loading |
| `Envelope` | the flap opens, the letter rises | invitations, unread mail, a gift |
| `FlipCard` | lifts, turns in depth, lands (600 ms, nearly all in the first 150; add `className="x-flip"` to see it turn) | flashcards, back of a card. Change the word only after it has turned back |
| `TearOff` | bends with your drag, then tears and keeps a ragged edge | redeem, dismiss for good |
| `PeelCorner` | the corner folds along your drag | hint, code, P.S. |
| `StickerSheet`, `StickerBoard` | peels off and leaves its silhouette | rewards, decorating |
| `Corkboard` | the pin pulls out, the note straightens and lifts, the pin goes back in | boards |
| `Notebook` | the page turns over the spiral | journals, lessons |
| `Bookmark` | a cloth ribbon pops into its dashed ghost | save |
| `PromptInput` | the paper plane flies off | send |
| `Stepper` | rattles at its limit | quantities |
| `Typewriter` | letters are struck one by one | one line on a hero, a receipt |
| `Marquee` | washi tape runs, with a pause button | announcements |
| `Boil` | three redrawn frames, six times a second | the one live drawing: waiting, recording |
| `confetti()`, `<Confetti burstKey={n} />` | paper scraps burst and fall | a real finish, once |

## 7. Sequences worth copying

![A plate slides on, and the bar dips](../screens/motion/bar-loader.jpg)

- **Today screen:** title underline (0 ms), cards drop (from 150 ms, 70 ms apart), the day's hatching is simply there. Total under 700 ms.
- **Finish the list:** tick (300), strike (from 260), count soaks in, `confetti({ origin: row })`, then Stubby `celebrate` replaces the list with `animate-pop`.
- **A drawing that grows:** a pot plant puts out a leaf for each job done and flowers at the last ([growing-plant.tsx](../demos/plants/growing-plant.tsx), 40 lines). Cut one doodle into a base and parts, stack a `WriteOn def={part}` for each one done in the same box, and give the base `animate={false}`. Also: a house with a window per chapter, candles on a cake, a rope of flags.
- **Know it, or not yet:** known: the word is circled in green, the card is filed on the pile, `TallyUp` adds a stroke. Not yet: a wavy red line, the card is tucked under the deck. The next card straightens as it becomes the top one ([study.tsx](../demos/flashcards/study.tsx)).
- **A status moves on:** spinner in the button, the `Timeline` mark is wiped on, a stamp pops over the sheet's edge if it was the last step, toast with Undo ([OrderPage.tsx](../demos/bakery/OrderPage.tsx)).
- **A streak grows:** today's cell in `HabitGrid` is stamped on, the number soaks in, `TallyUp` adds its stroke.
- **Load the bar:** a plate slides along the sleeve, hits the others, and the bar dips under it (320 ms). "Log" lifts the bar and puts it back, and the plates rattle. The same for anything with weight: coins in a jar, books on a shelf ([bar-loader.tsx](../demos/training/bar-loader.tsx)).
- **Rest between two things:** `ProgressLoop` is wiped back slowly while the figure inside counts down; at the end it turns green and the word changes to "Rested". Only the figure changes each second, and it does not soak.
- **A change is accepted:** old words struck in the text, then the new ones soak in with a green line, the card is filed on the tally ([pictures](reading-and-review.md)).
- **A rope of flags:** each thing ticked hangs its flag, which swings in from its top edge; flags still to come are dashed ([street-party](../demos/street-party/party.js)).
- **Log a glass of water:** button sinks, `ProgressLoop` carries on, `FreshNumber` soaks in. At 100% the loop turns green and closes, and a "Done" stamp gets `animate-pop`.
- **Save a form:** spinner in the button, dialog fades, the new row is tossed into the list, toast with Undo.
- **Answer a quiz:** the choice is circled by the pen (`Circled animate show`), then a green tick is written beside it; if it was wrong, red pencil strikes it and the right answer is underlined in **green**.
- **Website hero:** lettering is there at once, the one marked word is circled at 300 ms, a callout arrow draws at 800 ms. Below, each section's cards drop as they scroll in. Never hide the headline behind an animation.

## 8. Moving something you drew yourself

**A state change** needs no code: put the mark in the `checked`, `hover` or `pressed` layer of a recipe and CSS switches it in the right time ([draw-your-own](draw-your-own.md)).

**A line that draws itself** in your own recipe:

```tsx
// in the recipe: the drawing, uncovered along its own path
import { reveal, revealId, REVEAL_DASH } from "@/lib/ink/recipes/draw-on-ink"
ink.layer("rest", () => reveal(ink, { id: revealId(ctx.seed, "a"), lines: [{ pts, o: { start: "soft", end: "flick" } }], pen: "ink", box: { w, h } }))

// on the host: play it
className={cn("relative isolate", REVEAL_DASH, "[&>svg_[data-part=reveal]]:animate-[ll-draw_var(--ll-dur-draw)_var(--ll-ease-out)_both]")}
```

**A line that follows a value** is the same drawing with `stroke-dashoffset: calc(1 - var(--v))` and a transition instead of an animation. [progress-loop.tsx](../extras/components/progress-loop.tsx) is the whole example, in 40 lines.

**A color that is laid down** (marker, highlighter): put it in `ink.part("swipe", …)` and wipe it: `[&>svg_[data-part=swipe]]:animate-[ll-wipe_var(--ll-dur-sheet)_var(--ll-ease-out)_both]`.

**A custom keyframe** is the last resort. Keep to this shape: start 1 to 3 degrees off and 8 to 26 px away, pass the resting place by 1 or 2 px at about 60%, end with `transform: none`. Always write the time as a token, `calc(var(--ll-dur-drop) * 1)`, never `340ms`, or reduced motion will not reach it.

| Token | ms | Token | ms |
|---|---|---|---|
| `--ll-dur-press` | 90 | `--ll-dur-drop` | 340 |
| `--ll-dur-hover` | 120 | `--ll-dur-toss` | 440 |
| `--ll-dur-fade` | 150 | `--ll-dur-soak` | 520 |
| `--ll-dur-pop` | 180 | `--ll-dur-boil` | 480 |
| `--ll-dur-sheet` | 300 | `--ll-dur-draw` | 600 |

Curves: `ease-settle` for paper, `ease-pop` for marks, `ease-dialog` for sheets, `ease-out` for pens. In plain CSS: `var(--ll-ease-settle)` and so on.

## 9. Reduced motion, calm, and checking

- All tokens multiply by `--ll-motion`, which is 0 when the person asks for less motion, so every movement jumps to its end. Marks with `animate` still wait until they are scrolled into view and for their `delay`; they then appear at once. For JavaScript timers use `useReducedMotion()` from `@/hooks/use-live-motion`.
- **Inside** a `calm` part (table, ledger, form) nothing arrives one by one and nothing boils; ticks, strikes and soaking figures stay. The page around it keeps its entrance, and a real goal is celebrated, once. An app that is calm throughout (admin, legal) drops confetti and `WriteOn`.
- **Look at it.** `node <this repo>/tools/film.mjs http://localhost:5173 strip.jpg --clip "#list" --click "#list [role=checkbox]" --at 0,100,200,300,500` saves a film strip like the ones above. One film takes 10 to 40 seconds, so run them one at a time or in the background. It films your own app, slows CSS, timers and confetti ten times, and gets to a later screen with `--before "click:text=Start; wait:800"`. Run `npm install` in this repo once first.
- The live board of every movement is `#/s/motion` in the lab: `npm run lab`.
- No React? The same motions as plain CSS classes: [plain-html](plain-html.md).

# Flourishes: the small details that make it Looseleaf

Any agent can produce cream cards on green. What makes a screen stand out is that **state is shown the way a person would mark paper**. The short version is in [first-build](first-build.md); open this page for more of them, for what belongs together on one screen, and when a screen feels plain.

![29 flourishes](../screens/boards/flourishes.jpg)

*(The numbers in the picture are its own; the words below each one match the names here.)*

## A. Functional: they carry information, so use them first

| # | The detail | What it says | How to get it | Use it in apps for |
|---|---|---|---|---|
| 1 | **Days gone by are hatched in pencil. The hatching stops at today**, which has only a short blue underline. The chosen day is circled in marker. | Over, now, chosen | `<Calendar disabled={{ before: today }} />`. For a week row, `DayStrip` in extras | Planners, bookings, streaks, rotas |
| 2 | **A colored flag sticks out of the card's far edge**, half on the paper and half over the desk, lighter where it covers paper | Which category | `<IndexCard flag="sky">`, or `EdgeFlag` in extras for any sheet | Projects, contacts, subjects, notes. One color per category across the app, and say it in words too |
| 3 | **The best or final figure is circled**, with a few words and an arrow | This is the one that matters | Charts: `annotations={[{ at: "max", text: "best day!", pen: "blue" }]}`. Totals: `<ReceiptTotal circled>`. Anywhere: `Circled` | Dashboards, budgets, results |
| 4 | **Small counts are tally marks**, the fifth stroke across the other four | How many, at a glance | `<Tally count={7} />`. If it grows while people look, `TallyUp` (extras) adds only the new stroke | Visits, votes, sets, position in a list |
| 5 | **Done is written, not faded**: the tick is drawn, then red pencil goes through the words | Finished | `Checkbox` with `Strike`, `CheckRow` in extras, `<StickyNote done>` | To-dos, onboarding, packing lists |
| 6 | **What is in progress is pinned** to the board; what is waiting lies loose | Being worked on | `fastener="pin"` on the active note only | Kanban, orders |
| 7 | **The open tab stands taller and the pencil line breaks under it**, so tab and page are one sheet | You are here | `Tabs`; `Folder` for the bigger version | Views of one thing |
| 8 | **The current row has a highlighter swipe and a blue bracket in the margin** | You are here | `Sidebar` with `isActive`; `TabBar` in extras on phones | Navigation |
| 9 | **An opened answer gets a blue brace in the margin** | This belongs to that | `Accordion`, or `Collapsible` with `bracket` | FAQ, details |
| 10 | **Unavailable is dashed pencil**, never a paler copy | Not now | Built in to every `disabled` control | Everything |
| 11 | **Errors are a teacher's red pencil**: red box, a "!", a wavy line under the words | Fix this | `aria-invalid` with `FieldError` | Forms |
| 12 | **What you wrote is blue** and what the app printed is black | Yours, ours | Built in to inputs, links, your chat bubbles, `Stepper` values | Forms, chat |
| 13 | **An old price is struck and stays readable** | It was, it is | `<Strike>$24</Strike>` | Shops, edits |
| 14 | **A saved item has a cloth ribbon; an unsaved one shows its dashed ghost** | You could keep this | `Bookmark` | Reading lists, favorites |
| 15 | **An unread letter is a closed envelope**, a read one is open | New | the `inbox` screen | Mail, notifications |
| 16 | **A stamp lands over the document's edge** | Decided, official | `Stamp`, `StampButton` | Paid, approved, void |
| 17 | **Selected table rows are one swipe of highlighter** under an accountant's double rule | Chosen | `Table` with `data-state="selected"` | Admin lists |
| 18 | **A sum is a till receipt** with pinked ends, a circled total and a barcode | Added up | `Receipt` | Orders, daily totals, error references |
| 19 | **Words stand on the printed lines**, large and small, also when they wrap and when a row is a tick box | Somebody wrote this | `OnLines` (extras) inside any sheet with lines; `x-on-rule` for a row with its own line ([how](paper.md#words-on-the-lines)) | Notes, lists, recipes, menus, opening hours |

## B. Material: they make the paper believable

- **Held, not floating.** Tape at a corner, a push-pin, a paper clip, a binder clip on a pad. Hold one or two sheets per screen and leave the others lying. Use one kind of tape per screen.
- **Holes are holes.** `<Page holes="start">` and `Ticket` cut through, so the desk shows.
- **More of the same underneath.** `<IndexCard stack={2}>` and `Notebook` show the edges of the sheets below.
- **Wear.** One coffee ring (`stain`), one curled corner (`curl`), a fold in a napkin. One per screen.
- **Things on the desk.** `<Desk objects={["clips", "pencil"]}>`. Two at most. They disappear on phones.
- **Filing marks.** Small graphite notes at the foot of a card: `no. 0042`, `1 of 4`, `p. 3`, `kept since March`. Cheap, and they make a card feel used. Use true numbers from your data.
- **Overlap.** A sticker or stamp crosses the edge of its sheet. Inside the margins it looks like clip art.

## C. Voice: one per screen

- **One marked word in the title.** Underline it ("Welcome **back**"), circle it ("Good to see **you** again") or highlight it ("Create your **account**"), with `Underline`, `Circled` or `Highlight`.
- **Riso lettering** (`Lettering`) for a hero: a second color a hair off register.
- **A handwritten aside with an arrow** (`Callout`): "two months free", "ship it today".
- **Stubby**, in the pose that fits: `search` for no results, `sleep` for quiet, `celebrate` for done, `shrug` for not found, `unplug` for offline, `peek` over a card's top edge.
- **Copy that sounds like a person** and stays exact: "Three letters are waiting", "Nothing sent yet", "Kept on this device".

## D. In motion

Half of the charm is here, and a screenshot does not show it. The seven motions every app needs, with code, are in [animation](animation.md). The small ones people notice:

- Hover draws a **second pen line** along the bottom and right, and the color shifts inside its outline as if printed out of register.
- A tick is **drawn along its path**, and its tail pokes out of the box. Then the words are struck.
- With `animate`, marks on text write themselves in reading order. `WriteOn` (extras) does it for any icon.
- A dialog lands a little crooked and straightens. A toast is tossed on the pile.
- Streaming words arrive wet and dry darker to lighter. The send button's paper plane flies off.
- A held note loses its pin, straightens and casts a longer shadow. At its limit, a stepper rattles.

The same action looks different on different things: solid things grow a line, flat things take a highlighter, written things get a thicker line, paper stays still ([variations](variations.md)).

## More, each with a picture

[About 40 flourishes found by using the site by hand](hands-on/flourishes.md): the used ticket with a hole in it, the envelope that opens when you subscribe, the pad that shows its pens as strokes, the photo that develops, and others. Open it when you want an idea for one object. What whole screens do is in [hands-on/blocks](hands-on/blocks.md).

## Ready-made sets

| Screen | Use these together |
|---|---|
| Today or planner | 1 hatched days, 5 written ticks, 4 tally of what is done, flags by category |
| Dashboard | 3 circled record, 18 balances as a receipt, a sticky note for what is live, `graph` paper |
| Chat or AI | 12 blue is you, soaking words, the plane, a taped code slip |
| List of records | 2 flags, filing marks, 14 ribbon, a pile behind the first card |
| Checkout | 18 receipt, 3 circled total, 4 tally beside the stepper, 16 PAID stamp at the end |
| Settings | flags on groups, a punched page, a live preview card |
| Sign-in | tape, Stubby peeking, one marked word |
| Board | 6 pins, 5 strikes, tally on column headers, mixed sticky colors by area |

## When it is too much

If data is hard to scan, remove from section C first, then B. Keep A. If everything is tilted, taped and stamped, nothing is. Money, health and legal screens keep to A, with the **figures** calm and level: `data-density="calm"` or `tilt={false}` on the table or list, not on the whole app. They still have an entrance, ticks that are written, and one celebration when something real is reached (a goal saved, a debt paid).

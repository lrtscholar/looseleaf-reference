# Small variations: the same action, told differently

A theme gives every control the same hover. Looseleaf does not: **what changes depends on what the thing is, which kind it is, how big it is and what just happened.** The components do this by themselves. This page is for checking your work, for custom pieces, and for choosing between variants. It is a look-up page.

## 1. The same trigger on different things

| | At rest | Hover | Press | On or chosen | Focus |
|---|---|---|---|---|---|
| **Button** `default` | terracotta, two passes of marker, ink outline | drop line, outline turns, color shifts in its outline | darker, sinks, drop line gone | | blue loop |
| `secondary` | one pass of highlighter | same | darker yellow | | loop |
| `outline` | white, ink outline | washes pale yellow, drop line | blushes pale terracotta | | loop |
| `destructive` | red pencil block, red felt outline | same as default | darker red | | loop |
| `ghost` | faint pencil outline, 40% | highlighter swipes in behind the words (300 ms), **no** drop line | second swipe | | loop |
| `link` | thin blue line under the words | a thicker brush line is drawn over it | line drops half a pixel | | loop |
| **Toggle** | whisper outline, or ink outline | yellow wash | sinks | yellow fill, lands turned and straightens | loop |
| **Tab** | gray hairline, pencil rule below | pale yellow, does not rise | | taller, dark outline, yellow, **the rule below breaks** | loop |
| **Tab** `line` | gray rule | darker rule | | thick blue bar | loop |
| **Checkbox** | white box | drop line | | marker, then the tick is written | loop |
| **Radio** | white ring | two short arcs beside the ring | | terracotta blot, then a spiral is scribbled in it | round loop |
| **Switch** | white pill | a line under it | | terracotta track, knob slides with overshoot | loop |
| **Text field** | ink outline, pencil placeholder | heavier outline | | what you type is blue | loop, also on click |
| **Select, date, combobox** | as a field | as a field | | **the whole field turns yellow while its list is open** | loop |
| **Search in `Command`, `PromptInput`** | one pencil rule, no box | | | | the **rule** turns thick blue, no loop |
| **Link row** (`Item`, table row) | nothing | flat yellow, no line | | solid yellow | loop |
| **Card, sheet, index card** | tilt under 1° | **nothing.** Paper does not react | | | |
| **Badge** with a link | flat pill | a line below | | | loop |
| **Chat suggestion** | cream bubble | drop line, **no** yellow | line gone | | loop |
| **Choice card** | pencil outline | second ink line inside | | yellow wash, heavier outline, dot scribbled | loop |
| **File row** | faint pencil outline | yellow wash; its x dabs only itself | | | loop |
| **Bookmark** | dashed ghost | pale preview of the ribbon | | cloth ribbon pops in | loop |
| **Day** | number only | yellow patch, no outline | | marker ring and light wash | ring larger than the cell |
| **Star rating** | pencil stars | fills up to the pointer, that star pops | | marker yellow, off its outline | loop |
| **Stepper** | number on a pencil line | only the half you point at turns yellow | | | loop on that half |
| **Price tag** | hangs from twine | swings under 1° | | | loop |
| **Flip card** | small curled arrow | the arrow is redrawn heavier | | turns over | loop on the arrow |

Read down a column and the logic shows: **solid things grow a line, flat things take a highlighter, written things get a thicker line, paper stays still.**

## 2. The same meaning at different strengths

| Meaning | Quiet | Normal | Loud |
|---|---|---|---|
| **Current** | blue rule under it | highlighter swipe | swipe and blue bracket in the margin |
| **Done** | tick | tick and strike | stamp over the edge |
| **Not available** | dashed outline | dashed and gray fill | hatched out, or a hole punched in it |
| **Wrong** | red line and words | red outline, "!" and squiggle | red box, hazard tape on the dialog |
| **Important** | underline | circle | circle with an arrow and three handwritten words |
| **New** | blue dot | label "new" on a red pencil rule | closed envelope, toss-in |
| **Waiting** | spinner in the button | hatching where it will be | Stubby or a boiling doodle, and a sentence |
| **Success** | "Saved" in graphite | green guest-check toast | confetti, once |

Use one step louder only when the consequence is one step bigger.

## 3. The tone changes more than the color

- **Alert:** default a pencil ring round the icon; info two thin blue pencil lines at the edge; success a green marker bar; danger a solid red bar and a red wash; warning the whole slip highlighted yellow; note no box at all.
- **Toast:** plain slip (message), green guest check (success), pink sticky (error), yellow sticky (warning), blue sticky (news). Each lies at its own angle, from -0.8° to 0.9°.
- **Upload row:** dashed while only chosen, pencil while sending, faint pencil when done, red wash and red pencil when it failed.
- **Drop area:** pencil stitches at rest, tighter stitches and yellow on hover, **blue** wiggling stitches while a file is over it, red stitches when it was refused.
- **Progress:** terracotta for effort, highlighter for time, green when complete, blue for the person's own. With no value it is a scribble, not a bar.
- **Sticky note:** yellow to do, green done, orange careful, pink urgent, blue tip. Pinned ones curl at the foot, taped ones lie flat.
- **Badge:** `default` pill with outline; `secondary` a highlighter swipe with no outline; `outline` a circled word; `destructive` red block; `tally` strokes for a number.
- **Separator:** pencil between rows, dashed for "optional below", wavy for a break in a story, torn or stitched between subjects, tape once at most.
- **Bubble:** blue felt with white words is you, cream is them, no box for a long reply, a red block for not sent.

## 4. Size and place change the drawing

- **Icons are three drawings:** 13 px and less, up to 19 px, and larger, with extra strokes over 40 px. Ask for the right `size`; never scale one with CSS.
- Under 30 px controls are filled with one blob and not with strokes; under 18 px boxes use the fine pen.
- Over 360 px wide, outlines are drawn calmer, or the wobble would look like a mistake.
- Neighbors in a group share one seam and only the cell under the pointer reacts.
- On phones: dialogs rise from the bottom, desk objects disappear, tooltips and hover cards do not exist, so write what they said.
- Right to left: bars, tails, arrows and margins change sides. Strokes are redrawn, not mirrored.

## 5. Density changes the pen

| | `comfortable` (default) | `compact` | `calm` |
|---|---|---|---|
| Outlines | felt, uneven | felt, uneven | fine pencil, even |
| Fill | off its outline, two passes | same | inside its outline, one pass |
| Hover | drop line outside | drop line | a second pencil line **inside** |
| Tilt | up to 2°, usually under 1° | same | none |
| Tape, torn, stitched separators | yes | yes | drawn as a pencil line |
| Button height | 36 px | 32 px | 28 px |

## 6. No two alike, on purpose

Every drawing has a `seed`, by default from its place in the app, so it looks the same on each visit and differs from its neighbors. **Pass `seed={item.id}` in lists**, so that a row keeps its outline when the list is sorted. Then vary by hand, a little:

- three cards: one taped, one pinned, one lying loose
- a list of notes: colors by meaning, `stack` only on the first
- a row of figures: one circled, the others bare
- repeated ticks, dots and tallies: never the same mark twice, never a different style either

## 7. After the action

The state a thing is left in is part of the design. A used ticket has a hole. A torn stub leaves a ragged edge. A peeled sticker leaves a gray silhouette. A sent napkin shows the note. A removed chart series has its name struck through. A copied code shows a tick, then the icon again. Two stamps print over each other. **When something is spent, change the object. Do not only gray it out.**

Every control's own page has the rest under "How it behaves", with pictures: [components/INDEX.md](../components/INDEX.md).

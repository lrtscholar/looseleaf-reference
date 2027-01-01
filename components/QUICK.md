# Quick sheet: every component, one line each

What to set and what goes wrong, for all 123. Read down to Layout, then the groups you will use. A component's own page has its code and picture. All imports are `@/components/ui/<name>`.

**Titles are plain divs** in Card, IndexCard, Item, StickyNote, Ticket, Napkin, LabelTag, Alert and Empty. For a real heading put one inside: `<CardTitle><h2>Orders</h2></CardTitle>`. `PageTitle` takes `as`. Dialog, Drawer and Sheet titles are headings already.

**Touch:** default controls are 36 px high. On phones aim for 44: `min-h-11` on buttons, `h-11` on fields.

## Layout

| Component | Set | Watch |
|---|---|---|
| [accordion](accordion.md) | `type="single" collapsible` or `type="multiple"`, `defaultValue` | Each item needs a `value` |
| [aspect-ratio](aspect-ratio.md) | `ratio={16 / 9}` |  |
| [card](card.md) | `stock`, `tape`, `fastener`, `tilt={false}` for tables | Title is a div. `stock="graph"` prints no grid until you add `rules="graph"`. It is a flex column: wrap inline marks in a `<p>` |
| [collapsible](collapsible.md) | `defaultOpen`; `bracket="curly"` on the content | No brace without `bracket` |
| [direction](direction.md) | `dir="rtl"` | Use `ps-`, `pe-`, `start-`, `end-` classes |
| [resizable](resizable.md) | `defaultSize`, `minSize`; `withHandle` | Needs a height. Stack on phones |
| [scroll-area](scroll-area.md) | `orientation`, `className="h-72"` | Needs a height |
| [separator](separator.md) | `variant`: pencil, dashed, wavy, dotted, tape, stitched, torn |  |

## Overlays

| Component | Set | Watch |
|---|---|---|
| [alert-dialog](alert-dialog.md) | On the content: `tone="danger"`, `size="sm"` | The action button is terracotta unless you pass `variant="destructive"` |
| [command](command.md) | `CommandDialog` with `open`, `onOpenChange`, `title` | Give the list and its rows `min-w-0` so long text does not widen it |
| [context-menu](context-menu.md) | Same parts as a dropdown menu; `variant="destructive"` | Always offer the same actions behind a visible button |
| [dialog](dialog.md) | `DialogTitle` is required; `tape`, `stock` on the content | On phones use `Drawer` |
| [drawer](drawer.md) | `open`, `onOpenChange`; `DrawerTitle` is required | Put the main button in `DrawerFooter` |
| [dropdown-menu](dropdown-menu.md) | `align="end"`; `variant="destructive"` on an item |  |
| [hover-card](hover-card.md) | `HoverCardTrigger asChild` | Never the only way to reach something: touch has no hover |
| [popover](popover.md) | `PopoverTrigger asChild`; `pin`, `tape` on the content |  |
| [sheet](sheet.md) | `side`, `binding` on the content; `SheetTitle` is required | Links to places on the same page: see "Links inside a phone menu" in guide/websites.md |
| [tooltip](tooltip.md) | `TooltipTrigger asChild` | Needs `TooltipProvider` at the root. Not a name for an icon button |

## Feedback

| Component | Set | Watch |
|---|---|---|
| [alert](alert.md) | `variant`: info, success, warning, note, destructive | Title is a div |
| [empty](empty.md) | `pose` or `doodle` on `EmptyMedia` | Title is a div. Always offer a way out |
| [progress](progress.md) | `value`, `tone` (marker, hi, green, blue), `size` | Default is terracotta: pick another beside a terracotta button. Needs `aria-label`. No red tone. For "low" use `tone="hi"` and say it in a red badge |
| [skeleton](skeleton.md) | `className="h-4 w-40"` | Match the shape of what is coming |
| [sonner](sonner.md) | `<Toaster position="top-center" />` once at the root; `toast.success("...", { description })` | Never inside a sheet. On phones `top-center` (the bottom covers a tab bar), on desktops `bottom-right` (the top covers the title) |
| [spinner](spinner.md) | `variant`, `size` | In a button use `aria-busy`, not `disabled`: dashed means unavailable |

## Marks

| Component | Set | Watch |
|---|---|---|
| [annotate](annotate.md) | `type`: highlight, underline, circle, box, brackets; `color`, `animate` | Nothing draws itself without `animate` |
| [arrow](arrow.md) | `direction`, `curve`, `tone`, `pointAt={ref}` | The prop is `pointAt`, not `to` |
| [asterisk](asterisk.md) | `mark`, `tone`, `href`, `label` | Give `label` when it links to a note |
| [bracket](bracket.md) | `kind="curly"`, `side`, `tone`, `animate` | Nothing draws itself without `animate` |
| [callout](callout.md) | `direction="up-left"` (where the arrow points), `tone` | Not `from` |
| [circled](circled.md) | `tone`, `shape`, `animate` | Bleeds 8 px: add `ms-3 me-3`. Stretches as a direct child of a flex or grid box: wrap in a `<p>` |
| [highlight](highlight.md) | `tone` (yellow, pink, green, blue...), `cover`, `animate` | Uses its own tone names, not the pen names. Nothing draws itself without `animate` |
| [quote](quote.md) | `size`, `rule` on `QuoteText` |  |
| [ribbon](ribbon.md) | `variant`, `tone` | One per screen |
| [scribble](scribble.md) | `tone`, `animate` | Nothing draws itself without `animate` |
| [signature](signature.md) | `flourish`, `size` |  |
| [squiggle](squiggle.md) | `kind`, `tone` |  |
| [strike](strike.md) | `tone`, `kind`, `show`, `animate` | `show={done}` turns it on and off |
| [tally](tally.md) | `count`, `size`, `tone`, `label` | Leave `animate` off a count people need at once. For one that grows: `TallyUp` in extras |
| [underline](underline.md) | `kind`, `weight="brush"`, `tone`, `animate` | Not `bold`. Nothing draws itself without `animate` |

## Chat

| Component | Set | Watch |
|---|---|---|
| [attachment](attachment.md) | `state`: uploading, processing, error, done; `size`; `orientation` | `AttachmentProgress value` draws the bar |
| [bubble](bubble.md) | `variant="default"` is you (blue), `muted` is them; `align="end"` for you; `tail` | Keep blue for the person using the app |
| [code-block](code-block.md) | `code`, `language`, `filename`, `diff`, `lineNumbers` |  |
| [marker](marker.md) | `variant="separator"`, `tone="new"` | This is a divider in a chat, not a pen |
| [message-scroller](message-scroller.md) | `autoScroll`, `messageId` on items | Needs a height |
| [message](message.md) | `align="end"` for you; `streaming` on `MessageText` |  |
| [prompt-input](prompt-input.md) | `onSubmit(value)`, `status`: ready, submitted, streaming, error; `onStop` |  |
| [typing-indicator](typing-indicator.md) | `pencil`, `label` |  |

## Data display

| Component | Set | Watch |
|---|---|---|
| [avatar](avatar.md) | `size`: sm to xl, `ring`; `tone` on the fallback; `status` on the badge | One tone per person, everywhere |
| [badge](badge.md) | `variant`, `tone`, `count`, `tally` | `tone` colors the default variant only. Status that changes; use `Stamp` for final ones |
| [carousel](carousel.md) | `opts`, `orientation` | Arrows jump about 17 px when pressed (bug in the original). Slides are counted in tallies |
| [item](item.md) | `variant`, `size`; `ruled` on `ItemGroup`; `asChild` for links | Title is a div. In the media slot a `Picture` of 40 to 48 px, or a felt `Icon` under 24 |
| [table](table.md) | `sticky`; `data-state="selected"` on a row | Put it in `grid-cols-1` or `min-w-0` or it widens the page. `tilt={false}` on its sheet. On phones turn rows into a list: guide/apps.md, "Patterns people ask for" |

## Interactive

| Component | Set | Watch |
|---|---|---|
| [boil](boil.md) | `active`, `fps` | One per screen at most |
| [confetti](confetti.md) | `ConfettiTrigger`, or call `confetti({ origin: element })` | Once per achievement. Pass the row or button as `origin`, or it bursts from the wrong place |
| [corkboard](corkboard.md) | `value`, `onValueChange`; `x`, `y`, `pinned` on each note | Needs a height. Give each note a `label` |
| [flip-card](flip-card.md) | `flipped`, `onFlippedChange`, `label` | Both faces must be the same size. Turns in 600 ms, mostly in the first 150: `className="x-flip"` shows the turn. Change the word after it has turned back |
| [marquee](marquee.md) | `speed`, `tape`, `controls` | One per page, and never for something people must read |
| [peel-corner](peel-corner.md) | `peeled`, `onPeeledChange`, `corner` |  |
| [reveal](reveal.md) | `effect`: wipe, soak, drop, pop, toss; `stagger` | Hidden until scrolled to: scroll before a screenshot |
| [sketchpad](sketchpad.md) | `tools`, `width`, `height`; `paper` on the canvas |  |
| [sticker-board](sticker-board.md) | `value`, `onValueChange`, `bounds` | Needs a height |
| [tear-off](tear-off.md) | `onTear`, `orientation`, `tornMessage` |  |

## Paper

| Component | Set | Watch |
|---|---|---|
| [bookmark](bookmark.md) | `pressed`, `onPressedChange`, `tone` | Needs an `aria-label` |
| [clipboard](clipboard.md) | `tone`; `stock`, `rules` on `ClipboardPaper` | At most 28rem wide. `ClipboardPaper` has lines: content in `OnLines` |
| [desk](desk.md) | `objects={["clips"]}`, `as="main"` | One, at the root. Headings and one short line may stand on it; longer text needs paper |
| [envelope](envelope.md) | `open`, `onOpenChange`, `stamp`, `airmail` | At most 24rem wide |
| [folder](folder.md) | `defaultValue`; `value` on tabs and contents | Three to five tabs |
| [index-card](index-card.md) | `flag="sky"`, `stack={2}`, `hole` | At most 28rem wide. Title is a div. Tall like a real card, so for rows in a list use `<Card stock="index-card">`. Content and footer go in `OnLines`, so that words stand on the lines. A flag needs 16 px of room beside it |
| [label-tag](label-tag.md) | `shape`: price, round, luggage; `twine`, `string` | Title is a div. Twine sticks out above: leave room |
| [napkin](napkin.md) | `fold`, `stain` | Title is a div. Not `coffee` |
| [notebook](notebook.md) | `binding`, `side`, `pages`, `tone`, `curl` | Buttons stretch: `className="w-fit"`. Leave 16 px beside the wire. Other text sizes or rows: `className="pt-0"` and `OnLines` inside |
| [page](page.md) | `width`: sm (32rem), md, lg, xl, full; `holes="start"`, `tape`, `torn`, `stain` | `PageTitle as` sets the heading level, `h1` by default. Content stretches buttons: `className="w-fit"`. No underline: `underline="none"`, not `false` |
| [paper](paper.md) | `stock`, `edge={{ top: "torn" }}`, `tape`, `fastener`, `tilt={false}`, `rules` | Pass `size={[w, h]}` for drawn edges on a server. With lines (`rules`): content in `<OnLines>`, no top padding, `ps-14` beside the red margin |
| [polaroid](polaroid.md) | `scene` or an `<img>` inside `PolaroidImage`; `develop`, `date` | Scenes are hills, sea, house, night. For a drawing instead of a photo put it inside `PolaroidImage`: `<div className="grid size-full place-items-center bg-index-card"><Doodle … /></div>` |
| [receipt](receipt.md) | `ends`; `className="text-[15px]"` (lines are 13 px otherwise); `<ReceiptLine qty={2} price="6.20">name</ReceiptLine>`; `<ReceiptTotal circled>10.70</ReceiptTotal>` | `price` is text, format it yourself. `circled` is there at once; to draw it: `<ReceiptTotal><Circled animate>10.70</Circled></ReceiptTotal>`. Not `label` and `amount` on a line |
| [sticky-note](sticky-note.md) | `color`, `done`, `onDoneChange`, `curl`, `fastener="pin"` | Not `tone`. `done` strikes at once in black; to see it written, put `<Strike tone="red" animate show={done}>` around the words. Title is a div. Fills its column: give it a width. At least 160 px high: `min-h-0` for one line |
| [tape](tape.md) | `kind`, `length`, `angle` | Usually you want `tape` on the paper |
| [ticket](ticket.md) | `stub`, `stock`, `punched` | At most 32rem wide: `mx-auto`, or `max-w-none`. Title is a div |

## Navigation

| Component | Set | Watch |
|---|---|---|
| [breadcrumb](breadcrumb.md) | `BreadcrumbPage` for the current page, `asChild` on links |  |
| [menubar](menubar.md) | `MenubarMenu` for each menu | Desktop only |
| [navigation-menu](navigation-menu.md) | `viewport={false}` for simple menus; `active` on links | On phones use a `Sheet` |
| [pagination](pagination.md) | `isActive`, `size` | Links are 36 px |
| [sidebar](sidebar.md) | `isActive`, `tooltip` on the button; `collapsible="icon"` | Needs `SidebarProvider` and `SidebarInset`. The main column needs `min-w-0`. Becomes a sheet on phones. `SidebarInset` is already the `<main>`: do not put another in it |
| [tabs](tabs.md) | `defaultValue`; `variant="line"` on the list | Tab and page are one sheet: put the list right above a Card, or use `line` when the content is several cards on the desk |

## Actions

| Component | Set | Watch |
|---|---|---|
| [button-group](button-group.md) | `orientation` | Children are ordinary `Button`s, usually `variant="outline"` |
| [button](button.md) | `variant`: default (terracotta, one per screen), outline, secondary, ghost, destructive, link; `size`: sm, lg, icon | 36 px high, `lg` 40. For touch add `min-h-11`. Stretches in a Card or Page: `className="w-fit"` |
| [stamp-button](stamp-button.md) | `text`, `ink`, `onStamp`, `place` | Works inside a `StampSurface` |
| [toggle-group](toggle-group.md) | `type="single"`, `value`, `onValueChange`, `variant="outline"` | Single can be cleared: ignore an empty value. Parts not chosen are see-through: on the desk put it on a slip. `size="lg"` for touch. It must fit on one line: when it wraps, one outline runs around both rows. For many choices use `Badge` buttons or several groups |
| [toggle](toggle.md) | `pressed`, `onPressedChange`, `variant` | Icon only needs `aria-label` |

## Forms

| Component | Set | Watch |
|---|---|---|
| [calendar](calendar.md) | `mode="single"`, `selected`, `onSelect`, `disabled={{ before: today }}`. Several days: `mode="range"`, `selected={{ from, to }}`, `excludeDisabled` (a range cannot run over a taken day), `max` (counts nights: 4 is five days) | No hatching without `disabled`. No paper of its own: put it in a Card. Cells 40 px, arrows 32: on phones `className="[--cell:2.75rem]"`, which needs 308 px inside the card (`px-2`), or use `DayStrip` |
| [checkbox](checkbox.md) | `checked`, `onCheckedChange` | 16 px: `className="size-5"` on phones, no `size` prop. Let the label be the 44 px target, or use `CheckRow` from extras |
| [combobox](combobox.md) | `items`, `value`, `onValueChange`, `multiple`, `loading` | On phones prefer `NativeSelect` |
| [date-picker](date-picker.md) | `value`, `onValueChange`, `min`, `max`, `format`, `invalid` | Wrong is `invalid` here, not `aria-invalid`. Pass `min` so past days are hatched |
| [dropzone](dropzone.md) | `accept`, `maxSize`, `onDrop`; `file`, `progress`, `status` on items |  |
| [field](field.md) | `data-invalid` on `Field`, `orientation="horizontal"`; `errors` or children on `FieldError` | Also set `aria-invalid` on the control, and `noValidate` on the form |
| [form](form.md) | React Hook Form's `control`, `name`, `render` | Add `noValidate` |
| [input-group](input-group.md) | `align="inline-start"` on the addon | Button sizes start at `xs` |
| [input-otp](input-otp.md) | `maxLength={6}`; `index` on slots |  |
| [input](input.md) | `aria-invalid`, `className="h-11"` for touch | 36 px high, 16 px text |
| [label](label.md) | `htmlFor`, `required` |  |
| [native-select](native-select.md) | `value`, `onChange`, `className="h-11 w-full"` (as wide as its words otherwise) | Words sit at the top in new Chromium without `styles/looseleaf-fixes.css` |
| [radio-group](radio-group.md) | `value`, `onValueChange` | 16 px circles. As a card people can tap: `<FieldLabel card><Field orientation="horizontal"><FieldContent><FieldTitle className="w-full">…</FieldTitle></FieldContent><RadioGroupItem /></Field></FieldLabel>` |
| [rating](rating.md) | `value`, `onValueChange`, `icon` (star, heart, sun), `readOnly` |  |
| [select](select.md) | `value`, `onValueChange`; `className="h-11"` on the trigger | On phones prefer `NativeSelect` |
| [signature-pad](signature-pad.md) | `value`, `onValueChange`, `penColor`, `required` |  |
| [slider](slider.md) | `value={[40]}` (always an array), `min`, `max`, `step`, `ticks` | Needs `aria-label` |
| [stepper](stepper.md) | `value`, `onValueChange`, `min`, `max`, `step` | Buttons are 30 px. For touch: `className="h-11 [&_button]:size-11"`. Draws its own buttons; no parts needed |
| [sticker-picker](sticker-picker.md) | `onSelect`, `recent` |  |
| [switch](switch.md) | `checked`, `onCheckedChange`, `size` | 24 px high: let its row be the target |
| [textarea](textarea.md) | `ruled`, `showCount` | Does not grow by itself in Firefox: set `rows` |

## Charts

| Component | Set | Watch |
|---|---|---|
| [chart](chart.md) | `config` on the container; `data`, `xKey`, `annotations={[{ at: "max", text: "...", pen: "blue" }]}` on the chart | The container needs a height: `className="aspect-auto h-64 w-full"`. Give `label`. Do not use terracotta beside a terracotta button. A note can be moved with `dx`, `dy` (px, right and down) when it covers an axis. `showValues` prints figures on bars: only with up to five on a phone. **Fifteen more types (before and after, surveys, timelines, forecasts, flows, charts people draw or drag), and which to pick: [guide/charts.md](../guide/charts.md)** |

## Stickers & doodles

| Component | Set | Watch |
|---|---|---|
| [doodle](doodle.md) | `name`, `size`, `accent` | One or two per screen. 48 names: [NAMES](../kit/art/NAMES.md). In a toggle or button add `className="size-auto"` |
| [mascot](mascot.md) | `pose`, one of: wave, point, peek, idle, think, search, write, sketch, carry, sleep, celebrate, shrug, oops, halt, unplug; `size` | One per screen |
| [seal](seal.md) | `variant`, `text`, `tone` | One per page |
| [stamp](stamp.md) | `text` (or a preset: `name="stamp-paid"`), `ink`: red, ink-you, green, ink; `shape`, `sub`, `w` | `text` is a prop, not children. Cross the sheet's edge, not the words |
| [sticker-sheet](sticker-sheet.md) | `stickers`, `columns`, `onPeel` |  |
| [sticker](sticker.md) | `name`, `size`, `rotate`, `peel` | Cross an edge. Two per screen. 96 names: [NAMES](../kit/art/NAMES.md) |

## Typography

| Component | Set | Watch |
|---|---|---|
| [handwritten](handwritten.md) | `as`, `strength` | A few words only |
| [kbd](kbd.md) | Children are the key | Hide on touch |
| [lettering](lettering.md) | `as="h1"`, `size`: sm to hero, `tone` (accents) | Not `accent`. One per screen |
| [typewriter](typewriter.md) | `text`, `mode`, `speed`, `loop` |  |
| [typography](typography.md) | `H1` to `H4`, `Lead`, `P`, `List` | `H1` and `H2` draw a rule: `rule={false}` to drop it |

## Icons

| Component | Set | Watch |
|---|---|---|
| [icon](icon.md) | `name` (lucide names), `size`, `label`; `tone="doodle"` adds the color, if the icon has an accent (house, utensils and some others have none) | 160 names and 21 in extras (those are not in the type `IconName`: type your own lists as `string`): [NAMES](../kit/art/NAMES.md). A wrong one compiles and draws a boxed `?`. Inside buttons and toggles it is 16 px unless it has a `size-` class |

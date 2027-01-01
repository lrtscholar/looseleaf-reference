# Mistakes agents make, and the fix

## It looks like a beige theme

| Symptom | Cause | Fix |
|---|---|---|
| Cream cards, thin gray borders | Built with `div` and Tailwind borders | Use the components |
| Everything is a white card in a grid | One paper for all | Give at least one object its own paper |
| Nothing is marked | Flourishes skipped | [Flourishes](flourishes.md), group A |
| Tape on every card | Decoration as style | One or two held sheets |
| Two or three orange buttons | Every button left on `default` | One `default`; the rest `outline`, `secondary`, `ghost` |
| Past dates simply gray | `disabled` not passed | `disabled={{ before: today }}` |
| Tilted text | `rotate` on the card | `tilt` prop on the paper |
| Flat fill on hover | Overridden with `hover:bg-` | Remove it |
| Small gray text | 12 px meta | 14 px, `text-muted-foreground` |
| A boxed question mark, or a `WriteOn` that draws nothing | A name that does not exist. It still compiles | [NAMES.md](../kit/art/NAMES.md); `node tools/names.mjs --check src` |
| A `Doodle` or big `Icon` shrinks to 16 px inside a button or toggle | They set `size-4` on every svg without a size class | `className="size-auto"` or `className="size-10"` on the drawing |
| Lines run through the words on `ruled` paper | The words keep their own line height and size | [`OnLines`](paper.md#words-on-the-lines) around the content; remove your own top padding and `leading-*` |
| Lines run through the words on `graph` paper | The grid prints under text too | Keep text on `graph` short and large, or leave `rules="none"` and only the green color |
| The words in a button jump when an icon appears | The icon changes the padding | Always render it, `invisible` until needed. That hides an icon, not a whole `Button`: its drawn frame stays. To keep a button's place, leave an empty `<span className="size-11" />` |
| A mark or a "checked" look never shows on your own piece | The state sits on an element that is not the svg's parent | [draw-your-own](draw-your-own.md), "The host is the switch" |
| Playwright cannot click a checkbox | A label covers it | Click the row's words: `getByText("Water the fern")`. On `CheckRow` use `click:role=checkbox >> nth=0` in the tools here |
| A drawing stays soft after it popped in | The finished animation kept it on its own layer | `looseleaf-fixes.css` ends arrivals cleanly. In your own: `animation-fill-mode: backwards`, not `both` |
| Emoji or lucide icons | Habit | `<Icon name="...">`, same names as lucide |
| Browser's own error bubble | Native validation | `noValidate` and `FieldError` |
| Circle stretched across the card | `Circled` is a direct child of a flex or grid box (every `Card` is one) | Wrap the line in a `<p>` or `<span>` |
| Tape or flag cut off | Parent clips or has no gutter | 16 to 24 px of room, no `overflow-hidden` |
| `stock="graph"` shows no grid on a `Card` | `Card` starts with `rules="none"` so text stays clear | Add `rules="graph"`, or use `Paper` |
| Page scrolls sideways on a phone | A table or chart stretches a grid column, or a torn bar bleeds past the edge | `grid-cols-1` (not bare `grid`) and `min-w-0`; `overflow-x-clip` on the root |
| Circle touches the word beside it | The loop bleeds about 8 px past its text | `ms-3 me-3` on `Circled` |
| Fewer refunds shown in red | Down treated as bad | Color by welcome or unwelcome, not by direction |
| Toast is painted over by the page | `Toaster` mounted inside a sheet; each sheet is its own stacking group | Mount it once at the app root, beside the desk |
| Button stretches to the full width | `PageContent`, `Card` and `Notebook` stack their children | `className="w-fit"`, or put it in a `flex` row |
| A mark never draws itself | `animate` is off by default | Add `animate` |
| Search results run off the sheet | The original's Ctrl K dialog lets long text widen its list | `min-w-0` on the list and its rows |
| Carousel arrows jump on press | Bug in the original, about 17 px | Keep the arrows' own position classes on a wrapper, or check yours by pressing them |
| `dashboard-01` chart tooltip says "undefined NaN" | The original formats the date twice | Format it once, in the tooltip or in the data |
| `sidebar-07` folded to icons does not mark the current page | Original behavior | Keep `isActive` visible on the icon with a highlighter swipe, and give every folded item an icon |
| `cta-01` ticket button crosses the perforation on a phone | Two buttons side by side | Stack them below `sm` |
| `landing-hero-01` header button leaves the sheet near 780 px | Too many items at tablet width | Move links into a `Sheet` below `lg` |
| Words sit at the top of a `NativeSelect` | New Chromium lays selects out as flex | Import `looseleaf-fixes.css` |
| Prices in a serif font: £286 | The font has no £ € ¥ ° ½ or ø | Import `looseleaf-fixes.css` |
| A mark is missing in a screenshot | It was still drawing | Wait 2 seconds; leave `animate` off a count people need at once |
| Confetti bursts from the wrong place | No origin given | `confetti({ origin: element })` |
| A ticket sits to one side | It stops at 32rem | `mx-auto`, or `max-w-none` |
| Stamp covers the words | Placed without looking | Give the sheet extra bottom padding and cross the edge, not the text |

## Common wrong guesses about props

| You would guess | It is |
|---|---|
| `<Receipt><ReceiptLine label amount>` | `<ReceiptLine qty={2} price="6.20">croissant</ReceiptLine>` |
| `<ReceiptTotal amount="10.70">` | `<ReceiptTotal circled>10.70</ReceiptTotal>` |
| `<Stamp color="green">PAID</Stamp>` | `<Stamp text="PAID" ink="green" />` |
| `<Page punch="left" coffee>` | `<Page holes="start" stain>` |
| `<Napkin coffee>` | `<Napkin stain>` |
| `<Callout from="top">` | `<Callout direction="up-left">` (the way the arrow points) |
| `<Lettering accent="tomato">` | `<Lettering tone="tomato" size="lg">` |
| `<Underline weight="bold">` | `weight="brush"` |
| `<PolaroidImage scene="lake">` | `hills`, `sea`, `house`, `night`, or a real `<img>` inside |
| `<Arrow to={ref}>` | `<Arrow pointAt={ref}>` |
| `<Sparkline width height>` | `className="h-8 w-20"` |
| `<BarChart highlight="max">` | `annotations={[{ at: "max", text: "...", pen: "blue" }]}` |
| `<PageTitle underline={false}>` | `underline="none"` |
| `<Doodle name="trophy">` | look in [NAMES.md](../kit/art/NAMES.md) |
| `<TimelineItem icon>` on the original | only the extras' `Timeline` has `icon` |
| `<Checkbox size="lg">` | `className="size-5"` |
| Sticky `tone` | `<StickyNote color="yellow">` |

Marks share one set of tones: `ink`, `blue`, `red`, `green`, `pencil`, `marker`, `orange`. `Highlight` and paper props use accents instead. Run the type checker: it catches these. It does **not** catch a wrong `name` on an icon, doodle or sticker, because any string is allowed; `tools/names.mjs --check` does.

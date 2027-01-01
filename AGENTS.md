# Looseleaf: read this file to the end, show mockups, then build

Looseleaf is the house style for every app, site and document here. It is an interface drawn by hand on real paper: cream sheets on a sage desk, felt-tip lines, one terracotta marker, a yellow highlighter. It looks playful and works like a serious product.

Read this file whole, then the pages in section 1, in that order. That reading decides whether the result looks right. Everything else is for looking up while you build. Do not open the whole library, and do not stop after this page.

![What it looks like](screens/pages/home.jpg)

## 1. Read in this order

**No React?** Read this file, the two pages in step 2, [guide/plain-html.md](guide/plain-html.md) and the page for your product in step 3. Skip 4 and 6.

1. This file, to the end. Install with [guide/setup.md](guide/setup.md) when you reach the mockups.
2. [guide/flourishes.md](guide/flourishes.md), the small details that make it Looseleaf and not a beige theme, and **part 1 of [guide/animation.md](guide/animation.md)**, the seven motions every app needs (and part 4 if things can be removed, filed or resolved). Skipping these two is the most common failure.
3. One of: [apps](guide/apps.md) (phone, desktop, dashboard) **together with [navigation](guide/navigation.md)**, how people get around, [websites](guide/websites.md), [other formats](guide/other-formats.md) (slides, documents, print, email, native, Figma).
4. [components/QUICK.md](components/QUICK.md): its first part, then only the groups you will use. What to set and what goes wrong, one line for each component.
5. The nearest finished thing: **one demo** from the table at the top of [blocks/INDEX.md](blocks/INDEX.md) (phone apps with each kind of navigation, detail page, workout with timer, back office with every state, reading and review, game, website with booking, plain HTML page, slides). Start from its code.
6. For a component you have not used yet, the "Must know" part at the top of `components/<name>.md`: one picture, the code and the traps. The rest of that page is for looking things up. A real product touches 15 to 25 components; that is fine. Never guess a prop: names differ from what you expect ([common wrong guesses](guide/mistakes.md)).

## 2. Show mockups before you build

The person picks the design; you do not guess it. Right after reading, before any data or logic:

1. Take **the one screen they will open most**. Make **three versions** of it (two for a small thing), real size: 390x844 for an app, 1280x800 for a desktop tool or website.
2. Make them differ in **idea, not in color**: what comes first, which paper it stands on, how you get around ([navigation](guide/navigation.md)). For example: everything on one page; a page for each day with dividers; a drawing that is the menu.
3. Build them from the real components with the person's own subject and words, as static screens (`?mock=a`, `b`, `c`, or three HTML files). No working buttons, no invented features. They follow every rule below.
4. Put them on one picture: `node <this repo>/tools/mockups.mjs mockups.jpg 390x844 "A. Everything on one page=http://localhost:5173/?mock=a" "B. ...=..."`. Look at it yourself and fix what is wrong.
5. **Show that picture** in your message, with one line for each (what it is good at), which one you would take and why, and one question: which one, and what should change? Then **stop and wait**. "B with the calendar from A" is a good answer.
6. Build from the chosen one, keep its code, and delete the others.

![What to show: two ideas for a tool library, made by an agent with this file](screens/mockups.jpg)

**Changing an app that exists:** one mockup of the changed screen is enough; for a small repair, none. **They already gave you a design, or said to just build:** skip the question.
**Nobody can answer** (you run on a schedule, as a test, or for another agent): make two versions, choose by the list in section 6, go on without waiting, and hand over the mockup picture with the result, saying which you took and why.

## 3. The rules

**Structure**
1. One desk, at the root. On it, one main sheet per screen (`Page`) or a few cards. On phones: `AppBar`, cards with a desk gutter, `TabBar`; or one sheet that fills the screen. Text on the bare desk: headings, and one short line such as a count or "Saved". Anything longer needs paper.
2. Use the real components from [original/src/components/ui](original/src/components/ui) and the [extras](extras/README.md). Do not redraw them with CSS borders, `rounded-lg`, blurred shadows or gradients. No React? Then the components are [kit/](guide/plain-html.md).
3. Choose the paper by meaning, before decorating: `graph` for numbers, `index-card` for records and lists, `receipt` for anything added up, `kraft` for packaging and footers, sticky notes for tasks and tips, `pad` for navigation, `napkin` for rough ideas. See [paper](guide/paper.md).
4. No two neighbors alike: vary how sheets are held (tape, pin, clip, nothing) and let the seeded tilt do the rest. Text itself never tilts.
5. **Words sit on printed lines, like handwriting.** In any sheet with lines (`rules`, `Notebook`, `IndexCard`, `ClipboardPaper`) wrap the content in [`OnLines`](extras/components/on-lines.tsx); a one-line row with a line under it gets `x-on-rule`. Lines through words are the quickest way to look wrong ([how](guide/paper.md#words-on-the-lines)).

**Color is a pen with a job**
6. Terracotta marker (`default` button) is the ONE main action on a screen (on a long page: in one screenful), and the "on" color of checks and switches.
7. Yellow highlighter means pointed at, selected or current. Blue felt means *you*: what you typed, links, focus, today, your messages.
8. Red pencil is danger and corrections, always with a word, icon or hatch. Green means done or correct. Graphite is secondary text and everything unavailable.
9. The eight bright accents (tomato to bubblegum) are for flags, stickers, avatars and chart series, never for text or buttons.

**Type and icons**
10. `font-script` for titles and big numbers, `font-hand` for everything else, `font-type` for stamps and serials, `font-mono` for code only. No other fonts, with one exception: the paragraphs of long reading may offer a plain serif ([reading-and-review](guide/reading-and-review.md)). The [fixes file](guide/setup.md) adds £ € ¥ ° ½ and accented letters the font lacks; without it they fall back to a serif. Labels are at least 14 px, phone inputs at least 16 px.
11. **Icons start in the Blend look**: `<Picture name="home" size={28} coloured={here} />` for places (tab bar, sidebar), link cards, list pictures and lone icon buttons of 24 px or more. Felt `<Icon>` stays inside buttons with words, fields, menus and tables, for arrows and plus, and below 24 px. Put `<PictureStyleSwitch />` in the settings, so the person can change to Felt or Pencil ([which goes where](pencil/GUIDE.md#4-where-a-picture-goes-and-where-the-felt-line-stays)).

**States and motion**
12. Every state is drawn and already built in: hover adds a second pen line, press sinks 1 px, focus is a blue loop, disabled is dashed, invalid is red pencil with an exclamation mark. Never override them with opacity or background colors.
13. **It moves like paper and ink.** Sheets drop, notes are tossed, words soak in, ticks and marks are written. Arriving is drawn, leaving is quick. Every screen has an entrance, and wherever something can be finished, added, removed or waited for, that moves too ([animation](guide/animation.md)). Marks draw themselves only with the `animate` prop (off by default). One thing at most keeps moving.

**Charm has a budget**
14. Per screen: one lettering or marked word in the title (and at most one highlighted phrase in the text), one or two fasteners, at most one mascot, at most two stickers or doodles, and **at least three functional flourishes** from the flourish page (hatched past days, category flags, circled record, tally counts, strike on done).
15. Dense or serious **parts** (the table, the ledger, the long form) use `data-density="calm"` or `compact`; the page around them stays alive. Data stays level, aligned and in `ll-num` figures.
16. Decoration never carries meaning alone and is hidden from screen readers. Meaning never rests on color alone.

## 4. Where to look

| You are building or deciding | Open |
|---|---|
| The details that make it stand out | [guide/flourishes.md](guide/flourishes.md) |
| A phone app, desktop app or dashboard | [guide/apps.md](guide/apps.md), [extras](extras/README.md) |
| **How people move around an app**: stacked screens, dividers, a map with a pull-up sheet, swiping rows, a trail, a player bar, a drawing as the menu | [guide/navigation.md](guide/navigation.md) |
| **Long reading, margin comments, suggested changes, an assistant that edits** | [guide/reading-and-review.md](guide/reading-and-review.md) |
| A landing page, docs, blog, shop or event | [guide/websites.md](guide/websites.md) |
| Slides, PDF, social image, print, email, iOS, Android, Figma | [guide/other-formats.md](guide/other-formats.md), [kit/](kit/) |
| **A page with no React** (plain HTML, Vue, a server template) | [guide/plain-html.md](guide/plain-html.md) |
| Is there an icon, doodle or sticker of a ...? | [kit/art/NAMES.md](kit/art/NAMES.md), or `node tools/names.mjs plant` (finds by meaning too) |
| Which component | [components/INDEX.md](components/INDEX.md) |
| How to use a component, in one line | [components/QUICK.md](components/QUICK.md) |
| Which whole screen to start from | [blocks/INDEX.md](blocks/INDEX.md) |
| Colors, type, the ten laws | [guide/look.md](guide/look.md) |
| Paper, edges, printed lines and the words on them, tape, shadows | [guide/paper.md](guide/paper.md) |
| Finished examples: detail page, timer, table with every state, review, game, booking form | [demos in blocks/INDEX.md](blocks/INDEX.md) |
| **Animation: what exists, when to use it, code to copy** | [guide/animation.md](guide/animation.md) |
| **Figures, surveys, plans, forecasts**: which chart for which question, fifteen types the original lacks, and how to make another | [guide/charts.md](guide/charts.md) |
| What hover, press, focus and disabled look like | [guide/interaction.md](guide/interaction.md) |
| How the same action differs by component, tone, size and density | [guide/variations.md](guide/variations.md) |
| Exactly what each control does, seen by hand | [guide/hands-on/00-interaction-grammar.md](guide/hands-on/00-interaction-grammar.md), then the component's page |
| 40 more flourishes, each with a picture | [guide/hands-on/flourishes.md](guide/hands-on/flourishes.md) |
| Which things go together | [guide/combining.md](guide/combining.md) |
| Installing in a project | [guide/setup.md](guide/setup.md) |
| **A new icon, doodle, sticker or idea in the same hand** | [guide/draw-icons.md](guide/draw-icons.md) |
| **Icons and pictures for navigation, link cards, exercises, food, things**: 1,188 in Blend, Felt and Pencil, findable by purpose, and the switch | [pencil/GUIDE.md](pencil/GUIDE.md) |
| A new component with drawn states, something to drag, parts that come and go | [guide/draw-your-own.md](guide/draw-your-own.md) |
| Density, accessibility, right-to-left | [guide/access-and-density.md](guide/access-and-density.md) |
| Something looks wrong | [guide/mistakes.md](guide/mistakes.md) |
| Everything the original site said | [guide/site-notes.md](guide/site-notes.md) |

## 5. The shortest correct app

```tsx
// main.tsx: once. styles/looseleaf.css and looseleaf-fixes.css are your only global styles.
<InkProvider textures={["linen"]}>   {/* @/lib/ink/react */}
  <PictureStyle>         {/* @/components/pencil/picture: icons in Blend, and the switch */}
  <TooltipProvider>      {/* @/components/ui/tooltip */}
    <Desk className="min-h-dvh p-4 sm:p-10" objects={["clips"]}>
      <Page tape="corner">
        <PageHeader><PageTitle>Today</PageTitle></PageHeader>
        <PageContent>...</PageContent>
      </Page>
    </Desk>
  </TooltipProvider>
  <Toaster />            {/* @/components/ui/sonner */}
  </PictureStyle>
</InkProvider>
```

To get the files into a project: `node <this repo>/tools/add-to-app.mjs <app>`. It copies everything, lists the packages to install, and needs no network. Details in [setup](guide/setup.md).

## 6. Before you say it is done

Look at a real screenshot at phone and desktop width, not only the code: `node <this repo>/tools/shot.mjs 390x844 look.jpg http://localhost:5173`. It waits for the drawing to finish, clicks its way to other screens with `--before`, and reports sideways scroll. Then answer each line. If one is "no", fix it. If your product has no such moment (a game without a network, a slide), say so and go on.

- [ ] **Mockups** shown, and this is the one that was chosen?
- [ ] **Icons:** every place in the navigation a `Picture`, colored only where you are; felt inside buttons; the switch in the settings?
- [ ] **Desk and paper:** is there visible sage desk (or one full sheet on a phone), real paper grain, and sheets that differ?
- [ ] **Words on the lines:** on every sheet with lines, do letters stand on them and never under or through them? `node <this repo>/tools/lines-check.mjs <address>` measures it.
- [ ] **One terracotta thing** per screen? Ticks in checkboxes do not count. A default `Progress` or chart is terracotta too: give it another tone.
- [ ] **Headings:** card titles are plain divs, so is there a real `h2` or `h3` inside?
- [ ] **Three functional flourishes** present, and can you name them?
- [ ] **Unavailable is hatched or dashed, today is a blue underline (and its row is yellow when it is also the current one), chosen is circled (several days in a row: one yellow swipe), done is ticked and struck?** Check every list, calendar and form.
- [ ] **Categories** have one accent each, used the same everywhere (flag, dot, avatar) and written in words?
- [ ] **Counts and records:** small counts as tallies, the best or total value circled?
- [ ] **Empty, loading, error, offline and success** states drawn, not left as defaults? (Stubby, Skeleton, FieldError, toast paper)
- [ ] **Forms** use `noValidate` and `FieldError`, so no browser bubble appears?
- [ ] **It moves:** the title mark draws, cards arrive, finishing something is written, the last one is celebrated, new things are tossed or soak in, things that leave go somewhere, waiting is drawn? A detail page needs only its entrance and what its own actions do. Look with `tools/film.mjs`.
- [ ] **Hover, focus and press** tried on every custom element? Keyboard loop visible?
- [ ] **Names exist:** `node <this repo>/tools/names.mjs --check src`? A wrong icon name compiles and draws a boxed question mark.
- [ ] **New icons and drawings** look like their neighbors? Felt icons pass `tools/draw-check.mjs`; pictures go through `pencil/tools/render.mjs`, which does its own check.
- [ ] **No** gray hairline boxes, pill buttons, blur shadows, gradients, emoji icons, other icon sets or system fonts (but for long reading)?
- [ ] **Phone:** no sideways scroll, targets at least 44 px, tab bar for main places?
- [ ] **Reduced motion and calm density** still read well?

In your summary, name the components used, the three or more flourishes, the motions, and what you checked by looking.

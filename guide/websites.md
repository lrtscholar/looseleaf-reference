# Websites

A site is a desk you walk along: one large sheet or idea per screenful, each section on a different paper. Two working pages: [demos/website](../demos/website/index.tsx) ([picture](../screens/demos/website.jpg)), short; and [demos/pottery](../demos/pottery/App.tsx) ([picture](../screens/demos/pottery.jpg)), a whole studio site with classes, steps, teachers without photos, prices, questions, a phone menu, its own drawings and a **booking form that works through to a confirmation** ([booking.tsx](../demos/pottery/booking.tsx)).

## The page, top to bottom

| Section | Start from | Notes |
|---|---|---|
| Bar | `announcement-bar`, `NavigationMenu` | paper strip, one terracotta button; `Sheet` on phones |
| Hero | `landing-hero-01`, `-02` | `Lettering`, one marked word, a collage of three or four real objects held differently |
| Proof | `logos-01` | washi strips; names in type |
| Features | `features-01` | three cards held three ways, or `variant="bento"` on cork |
| How it works | a numbered `Timeline` or taped code slips | big script numerals |
| Show it | your real component on a taped page | let people press it |
| Prices | `pricing-01` | the popular plan is taller and has a medal |
| Words from people | `testimonials-01` | six quotes, six papers |
| Questions | `faq-01` | ruled paper |
| Booking, sign-up | [booking.tsx](../demos/pottery/booking.tsx), `checkout-01` | numbered steps on one sheet, the receipt beside it adding up, one terracotta button; the confirmation is a ticket with a stamp |
| Last call | `cta-01` | a ticket |
| Foot | `footer-01` | torn kraft, one stamp |

What each finished page does, one by one: [hands-on/pages-one-by-one](hands-on/pages-one-by-one.md).

## Rhythm

- Content 72rem at most, text 42rem. Section gaps 96 to 144 px on desktop, 64 on phones.
- Alternate: objects on the open desk, then one large sheet, then objects again. Two full sheets in a row need a torn edge or tape between them.
- Headings may stand on the desk in ink. Paragraphs longer than two lines need paper.
- Let one object hang over a section's edge.
- One terracotta button per **screenful**, not per page. The same action may come back at the hero and at the end; between them use `outline`.
- Use `Reveal` on headings and the first object of a section. Never on text people came to read.

## Kinds of site

- **Docs:** `sidebar-02`, `Prose` on one page, `sidebar-14` as contents, `CodeBlock`. Calm density.
- **Blog:** one `Page` with `ruled` or plain paper, `Quote`, `Asterisk` notes in the margin, `Signature` at the end.
- **Portfolio:** `Corkboard` or a photo wall, `profile-page`.
- **Shop:** `LabelTag` prices, `Polaroid` products, `Receipt` basket.
- **Event:** facts on a `Ticket` laid over the picture; the programme as rows, over ones hatched, the one now highlighted, a flag for each kind; who brings what as a list to tick; the form becomes a ticket with a stamp. `Envelope` for a private invitation. The [street party](../demos/street-party/index.html) ([picture](../screens/demos/street-party.jpg)) has all of it, without React.

## Practical

- Words are real text, so search engines and screen readers get them. Give the page one `h1`; `Lettering as="h1"` works.
- Server rendering: seeds make the drawing equal on both sides. Pass `size` to sheets with drawn edges so they are in the first HTML. Grain adds about 100 KB of HTML once.
- For a static page with no React: [plain HTML](plain-html.md).
- Social image: [other formats](other-formats.md), one command.
- **Links inside a phone menu.** When a `Sheet` closes it gives focus back to the menu button and the page jumps up again. Remember the target, and scroll after it has closed:

```tsx
const goal = useRef<string | null>(null)
<SheetContent onCloseAutoFocus={(e) => { if (!goal.current) return; e.preventDefault(); document.querySelector(goal.current)?.scrollIntoView(); goal.current = null }}>
  <SheetClose asChild><a href="#prices" onClick={() => { goal.current = "#prices" }}>Prices</a></SheetClose>
```

- **Weight.** A page with 20 components is about 600 KB of script, gzipped: the engine, every icon and Radix. For a site that must be light, load the form or calendar with `React.lazy`, render on the server, or use [plain HTML](plain-html.md).
- **Links in text:** `className="text-ink-you underline underline-offset-4 outline-none focus-visible:ll-swipe"`, or `Button variant="link"`. A bare `<a>` gets a hard blue focus box.

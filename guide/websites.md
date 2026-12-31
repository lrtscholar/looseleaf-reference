# Websites

A site is a desk you walk along: one large sheet or idea per screenful, each section on a different paper. A working page is in [demos/website](../demos/website/index.tsx) ([picture](../screens/demos/website.jpg)).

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
| Last call | `cta-01` | a ticket |
| Foot | `footer-01` | torn kraft, one stamp |

What each finished page does, one by one: [hands-on/pages-one-by-one](hands-on/pages-one-by-one.md).

## Rhythm

- Content 72rem at most, text 42rem. Section gaps 96 to 144 px on desktop, 64 on phones.
- Alternate: objects on the open desk, then one large sheet, then objects again. Two full sheets in a row need a torn edge or tape between them.
- Headings may stand on the desk in ink. Paragraphs longer than two lines need paper.
- Let one object hang over a section's edge.
- Use `Reveal` on headings and the first object of a section. Never on text people came to read.

## Kinds of site

- **Docs:** `sidebar-02`, `Prose` on one page, `sidebar-14` as contents, `CodeBlock`. Calm density.
- **Blog:** one `Page` with `ruled` or plain paper, `Quote`, `Asterisk` notes in the margin, `Signature` at the end.
- **Portfolio:** `Corkboard` or a photo wall, `profile-page`.
- **Shop:** `LabelTag` prices, `Polaroid` products, `Receipt` basket.
- **Event:** `Ticket`, `Envelope` invitation, `Stamp`.

## Practical

- Words are real text, so search engines and screen readers get them. Give the page one `h1`; `Lettering as="h1"` works.
- Server rendering: seeds make the drawing equal on both sides. Pass `size` to sheets with drawn edges so they are in the first HTML. Grain adds about 100 KB of HTML once.
- For a static page with no React, use [kit/looseleaf-lite.css](../kit/looseleaf-lite.css).
- Social image: `SlideSheet` at 1200 by 630, captured.

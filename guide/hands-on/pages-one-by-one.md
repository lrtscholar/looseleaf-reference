# pages-one-by-one

Every block that is not a sidebar, one line or more each. I opened each at desktop width (a 778 px preview) and at 294 px, which is what the site's own preview leaves on a phone. Fourteen pages looked cut off or crowded at 294 px, so I opened those again at 380 px, the width of a real phone, and nearly all of them fit. "Narrow" gives the real-phone result where I have both. Pages already covered in [blocks](blocks.md) are at the end. Sidebars are in [sidebars](sidebars.md).

## Marketing
| Page | What only this page does | Narrow |
|---|---|---|
| **announcement-bar** | Kraft strip taped at both ends with a ribbon that says New. Closing it leaves a small link, "Bring the announcement back", so nothing is lost. | Text wraps; the menu links are dropped, the main button stays. |
| **cta-01** | One large admit-one ticket: Stubby and a serial number on the stub, a party popper stuck over the corner. | The stub stays at the side, so the text column is narrow and **the second button runs across the perforation**. At 294 px the headline breaks inside a word. Move the stub below. |
| **landing-hero-01** | Three marks are drawn in turn: wavy underline at 600 ms, highlight at 1100, red circle around "Free" at 1600. The order leads the eye from claim to price. | The collage unstacks into a column. The header fits here, but **at about 780 px (a tablet) its last button runs off the sheet**. Hide the links sooner. |
| **landing-hero-02** | The picture of the product **works**: tick the list and the bar turns green, the tally grows and an ALL DONE stamp lands. | Margin notes disappear; the checklist stays usable. |
| **features-01** | Two versions: three index cards, or a corkboard where each feature gets its own paper and shows itself instead of being described. | Cards stack. |
| **faq-01** | Answers are written on the ruled lines, with a blue bracket in the margin beside the open one. Opening one closes the other. | The "Still stuck?" card moves below the list. |
| **pricing-01** | The popular plan has a medal sticker and a highlighted name. Yearly rewrites the prices. The picked plan's button says "Picked" with a tick. A hand arrow notes "two months free". | Cards stack, popular second. |
| **logos-01** | Two tapes run in opposite directions; **one** button stops both. | Same. |
| **testimonials-01** | Six quotes on six papers; the paper is the only variety. Nothing reacts to the pointer. | One column; the long quote gets a very narrow measure because of its big quotation mark. |
| **footer-01** | Kraft torn along the top, sewn with a stitch, and a round rubber stamp. Links get a yellow swipe. | Lists go to two columns. |

![Marketing pages](../../screens/interactions/pages-marketing.jpg)

## Accounts
| Page | What only this page does | Narrow |
|---|---|---|
| **login-02** | Half paper, half desk. The desk half is a collage, with a note that says "psst: tab works too". One word is circled in blue. | The collage is dropped, not squeezed. |
| **login-03** | Social buttons first, then email. The success note sits **between** them, next to the fields it is about. | Same. |
| **login-04** | Form beside three polaroids taped to kraft. | The pictures are dropped. |
| **forgot-password-01** | The card is **replaced** by "Check your email" and Stubby changes from a magnifier to an envelope. The text never says whether the account exists. | Same. |
| **signup-01** | A clipped guest check: dashed tear lines and a member number at the foot. | Same. |
| **signup-04** | Beside the form lies a welcome kit of nine stickers. **They peel off while you sign up** and leave gray shapes. | The kit is dropped. |
| **signup-05** | One field. The button goes dashed with "Sending", then the note appears and the button becomes "Use a different email". | Same. |

![Account pages](../../screens/interactions/pages-accounts.jpg)

## Dashboards, settings and the rest
| Page | What only this page does | Narrow |
|---|---|---|
| **dashboard-01** | Numbers have small hand-drawn trend arrows with a sentence each ("A busy month, thank goodness"). The chart has a drawn arrow to its best day. Picked rows get solid marker. | Sidebar hides, cards stack. |
| **dashboard-analytics** | Changing 7, 30 or 90 days redraws every number, line and chart together. The biggest drop in the funnel is circled in red. | Cards stack. |
| **dashboard-finance** | Balances are a till receipt with the total circled. Budget bars go green, then yellow when nearly or exactly spent, then red **with the word "Over by $32.90"**. A slow month is circled on the chart. | Columns stack, receipt first. |
| **empty-search** | Results filter as you type. With none, Stubby searches, **your own words are quoted back**, and three searches that do work are offered. | Same. |
| **profile-page** | Photo is a taped polaroid. Follow becomes "Following" with a tick and the follower count goes up by one. Weeks are counted in tally marks, this week in marker. Notebooks are closed covers with elastic bands. Stickers not yet earned are faint. | Sections stack. |
| **settings-appearance** | Theme, density and motion are choice cards, and a sample page below changes at once. Two themes are dashed and say "soon". | Cards stack. |
| **settings-billing** | The plan is a ticket. Choosing another plan opens a blue note with the exact cost and date before the button appears. Usage bars turn to terracotta marker at 90%. Every invoice is a receipt. | Stacks. |
| **settings-notifications** | "Nothing" mutes everything below it, which turns dashed instead of vanishing. Days are a row of seven toggles. | The table keeps three narrow check columns. |
| **settings-profile** | An index card at the foot shows how others see you **while you type**; initials change with the name. Saving presses a green seal on the card, beside "Saved. Your card is up to date." | Stacks. |

![Dashboards and settings](../../screens/interactions/pages-data.jpg)

**Bug to avoid.** On dashboard-01 the chart's tooltip shows **"undefined NaN"** instead of the date. The label arrives already formatted and the page formats it a second time. Leave out `labelFormatter` when `xFormatter` is set.

![Tooltip bug](../../screens/interactions/dashboard-tooltip-bug.jpg)

## Covered in blocks.md
State shown by the object itself: onboarding-01, kanban-board, newsletter-01, checkout-01, calendar-planner. Mascot states: otp-01, login-05, error-404, empty-inbox. Forms: login-01, signup-02, signup-03, reset-password-01. Apps:
- **chat-app**: a list on a clipped pad; opening a chat replaces the list and adds a back arrow in the narrow preview.
- **file-explorer**: folder tabs in kraft; the table sits straight on the card, with no white sheet.
- **inbox**: until a letter is picked, the reading side shows a paper plane and "Pick a letter to read".
- **notes-app**: tag tabs down the side; opening a note shows a spiral page and a bar of four marks drawn as themselves (highlighted Aa, underlined Aa, circled Aa, struck Aa).
- **error-500**: Stubby sweats beside a pink "sorry!" note; the incident number is on a receipt you can copy.

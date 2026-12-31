# site-shell

- **Desk**: the page is a green cloth desk. Real objects lie on it (paper clips, a cup ring in the corner). A "Things on the desk" switch in the display settings removes them.
- **Side menu**: a pad under a binder clip. The current page has a marker swipe, and the pad scrolls to it by itself.
- **"On this page"**: a small taped note. The section you are reading gets the marker.
- **Page title**: highlighter swipe under the title, a different length each time.
- **Example viewer**: Phone, Tablet and Full buttons, plus a grip on the right edge, resize the preview so you can watch a component reflow.
- **Display settings**: density, motion, and the desk switch.
- **Page not found**: Stubby searches with a magnifier and offers near matches.
- **Phone**: the menu is the same yellow pad, sliding in from the left.

![Settings and phone](../../screens/interactions/site-shell-settings.jpg)

**Two problems on the original. Do not copy them.**

1. **Search (Cmd+K)** opens stuck to the left edge and its text runs off the sheet across the page. I saw this on the live site at 1512 px wide and in a local build at 1160 and 1440. The result list does not limit its width, so long descriptions push it out. Give the list's container `min-width: 0` (or `grid-template-columns: minmax(0, 1fr)`) and test it with long text.
2. **Toasts inside a sheet** are painted over by the page (see [sonner](../../components/sonner.md)).

![Search](../../screens/interactions/site-shell-search.jpg)

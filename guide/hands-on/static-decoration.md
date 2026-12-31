# static-decoration

These components have no hover or press behavior of their own. I looked at each while scrolling and pointing.

**Drawn on once, when they first scroll into view, in reading direction** (600 ms), **but only with the `animate` prop, which is off by default**: `underline`, `circled`, `bracket`, `arrow`, `scribble`, `squiggle`, `strike`, `tally`, `annotate`, `highlight`, `quote`, `callout`, `signature`. Agents forget this prop and lose the best motion in the system. Turn it on for one or two marks in a view.

**Never move**: `paper`, `tape`, `seal`, `stamp` (when used as a mark), `lettering`, `handwritten`, `label`, `typography`, `separator`, `avatar`, `aspect-ratio`, `clipboard`, `desk`, `icon`.

**Tremble only when asked** (`boil`): `doodle`, `sticker`, `mascot`.

What to copy: motion belongs to *marks being made*. Paper, tape and pins stay still unless someone picks them up.

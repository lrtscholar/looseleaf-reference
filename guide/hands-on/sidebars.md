# sidebars

All sixteen sidebar layouts, used one by one: pointed at, opened, folded, collapsed, and opened again at phone width (390 px).

## What all of them share
- **A yellow pad under a binder clip** with a torn top edge and blue ruled rows, 256 px wide unless noted. The page beside it is white paper with a pencil rule under its header.
- **Where you are**: a highlighter swipe. Top-level rows add a small blue bracket in the margin. Indented pages get a shorter swipe and usually no bracket. The path in the header ends in a double blue underline, so the place is marked twice.
- **Pointing at a row** gives it a yellow swipe too. The current row is the bold one; the bracket helps where there is one.
- **Folding**: the row's chevron turns and the children drop under a pencil line in the margin (300 ms).
- **Collapse**: header button, Ctrl/Cmd+B, or a click on the thin strip at the pad's edge. The pad slides out over 300 ms and the page takes its room. With two sidebars on a page the shortcut goes to the one that holds focus.
- **Phone**: the pad is hidden. The same button slides it in over the page, with a gray wash behind. Nothing overflowed at 390 px on any of the sixteen.

![All sixteen](../../screens/interactions/sidebars-all.jpg)

## One by one
| Layout | Structure | Collapse | Only here |
|---|---|---|---|
| **01** | groups with quiet headings, edition switcher, search | leaves | The plain model. The switcher opens a slip as wide as the pad, with a tick at the current edition. |
| **02** | as 01, each heading folds | leaves | Headings have a chevron and turn yellow when pointed at. All start open. |
| **03** | bold sections with indented pages | leaves | Everything is always visible, like an outline. Long names wrap to two lines instead of being cut. |
| **04** | as 03, **floating**, 304 px | leaves; the page keeps its margin | Two sheets with desk between them. No pencil rule under the page header. |
| **05** | sections with **plus and minus** | leaves | Signs swap, no turning chevron. Several can be open. Only the current section starts open. |
| **06** | sections open **menus beside the pad** | leaves | Rows end in "...". On a phone the menu opens below. A white sign-up card sits at the foot: a bad address turns red inside the card; success removes the form and leaves one green line. |
| **07** | switcher, folding rows, projects, account | **to 48 px of icons** | The clip comes off. Yellow slips name each icon. Page header gets shorter. See the two problems below. |
| **08** | as 07 on an **inset** page | leaves | The chevron is its own button, so the row can be a link. Project "..." appears only when pointed at; on a phone it is always shown. Support and Feedback sit at the foot. |
| **09** | **two levels on one pad**: folder icons, then letters, 350 px | second level leaves, icons stay | Picking a letter fills its whole row yellow and clears its red unread dot. "Unreads" filters the list; the open letter stays open. An empty folder says so in words. On a phone both levels fit in the pad. |
| **10** | notes: favorites and workspaces with emoji-like icons | leaves | On hover a workspace icon turns into its fold arrow. The page's star fills with a yellow square. The "..." opens a long slip in groups. On a phone the title in the path is shortened. |
| **11** | **file tree** any depth | leaves | Changed files carry a blue M or U in the margin. Folder icons open with the folder. The bracket moves in with the depth. Picking a file rewrites the path and the title. |
| **12** | **calendar**, ticked calendars, account on top | leaves | The picked day is **circled in red pencil** and becomes the page title. Unticking a calendar updates the count in the sentence on the page. |
| **13** | short menu; **settings in a dialog** with its own pad | leaves | The dialog is a small app: pad on the left, path, page of switches. On a phone the inner pad is **replaced by a select**, and the dialog comes up from the bottom. |
| **14** | contents list on the **right** | leaves to the right | The button moves to the far end of the header. On a phone it slides in from the right. The example is static: clicking another entry does not move the mark, so wire that up. |
| **15** | notes left, **week pad right** | left leaves; right stays | The right pad is held by **washi tape, not a clip**, so the two are not twins. Below 1024 px wide it disappears, and the page text says so. |
| **16** | **header across the whole window**, pad below | leaves | The search box lives in the header, so it survives collapse. On a phone the path is dropped and search takes its place. |
| **sidebar-shared** | the kit of parts | leaves | Nothing new: switcher, search, account menu, lists, calendar, page header, empty note. |

![Collapsed](../../screens/interactions/sidebars-collapsed.jpg)

![Phone](../../screens/interactions/sidebars-phone.jpg)

![Details](../../screens/interactions/sidebars-details.jpg)

## Which one to use
- Docs or a handbook: 01 to 03. Many sections: 05. Very few rows: 06.
- A work app: 07 when people need width, 08 when the page should look like a sheet on the desk.
- Mail or chat: 09. Notes: 10. Files: 11. Scheduling: 12 or 15. Reading: 14. Global search: 16.

## Problems to avoid
1. **07, collapsed to icons, does not show where you are.** The current page is an indented child, so no icon is marked. Mark the parent icon too.
2. **07, collapsed: clicking an icon that folds shows nothing**, because its children are hidden. Open a menu there, as 06 does, or expand the pad first.
3. **Current and pointed-at rows look nearly the same** where there is no bracket (03, 04, 05, 14). Make the pointed-at swipe lighter.

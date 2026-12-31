# Folder

A manila file folder that is also a set of tabs: a row of paper tabs standing on a sheet of the same paper. The active tab is the folder's own color and runs down into the body, so tab and folder are one piece; the others stand a little lower and darker. It is Radix Tabs underneath.

![Folder examples](../screens/components/folder.jpg)

## Must know

- **Set:** `defaultValue`; `value` on tabs and contents
- **Watch:** Three to five tabs
- **Keep:** The active tab and the body are one piece of paper; the others stand lower and darker behind.

```tsx
import { Folder, FolderContent, FolderTab, FolderTabs } from "@/components/ui/folder"

<Folder defaultValue="inbox">
  <FolderTabs aria-label="Mail">
    <FolderTab value="inbox">Inbox</FolderTab>
    <FolderTab value="drafts">Drafts</FolderTab>
  </FolderTabs>
  <FolderContent value="inbox">Three letters are waiting.</FolderContent>
  <FolderContent value="drafts">Two drafts.</FolderContent>
</Folder>
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Sections of a project, case files, months, a filing cabinet.
- **Not for:** More than five tabs; switching small views (tabs).
- **Goes with:** item, table, page, tabs

## How it behaves

- Tabs are cut from the same kraft card as the folder. The **active tab is lighter and joined to the body** with no line between them.
- **Hover** lightens a closed tab. A disabled tab is only a dashed outline.
- Changing tab swaps which tab is joined, so the folder looks reshuffled, not repainted.

![Tabs](../screens/interactions/folder-tabs.jpg)

Drawn states: rest, checked, disabled, hover. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/folder.tsx`](../original/src/components/ui/folder.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/folder.json`

## Props

**`Folder`** The Radix Tabs root, a flex column at most 42 rem wide. It takes the Tabs props (`value`, `defaultValue`, `onValueChange`, `dir`, `activationMode`) except `orientation`: a folder's tabs stand along its top edge, so it is always horizontal (Left / Right move between tabs; Up / Down do not).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `stock` | `StockName` | `"kraft"` | What tabs and body are made of: kraft (manila), sticky-yellow, paper, index-card ... |

**`FolderTabs`** The tab strip (`role="tablist"`), standing on the body, above it in stacking. Give it an `aria-label`.

**`FolderTab`** One tab (`role="tab"`), 2.25 rem high (2 rem compact, 1.75 rem calm), its paper drawn behind the label. The active tab is the front one; a disabled tab is only a dashed pencil outline. Arrow keys, Home and End move between tabs; the label is real text.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | Which panel it opens. |
| `disabled` | `boolean` |  | Skipped by the arrow keys; drawn as a dashed ghost. |

**`FolderContent`** The panel a tab opens onto (`role="tabpanel"`), a Paper in the folder's stock, square to the desk. Only the active panel is in the page.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` (required) | `string` |  | The tab it belongs to. |
| `crease` | `boolean` | `true` | The fold across the top of the sheet. |
| `tape / fastener / edge / shadow / seed / tilt` | `Paper props` |  | As on any sheet (tilt defaults to none, so the tabs stay square to the body). |

## Examples to copy

- [A folder with tabs](../original/src/docs/examples/folder/01-default.tsx): The front tab is the folder's color and runs into the body; the others stand behind it. Arrow keys move between tabs; Home and End jump.
- [Manila, yellow, white](../original/src/docs/examples/folder/02-stocks.tsx): The folder is whatever its stock is: manila, a legal-pad yellow or white card. A folder with one tab is just a labeled folder.
- [Controlled](../original/src/docs/examples/folder/03-controlled.tsx): The open tab is your state: `value` and `onValueChange`, as on Tabs. Here a button jumps to the next one.
- [Project files](../original/src/docs/examples/folder/04-project-files.tsx): A real page: a project's tasks, notes and files as tabs on one folder, with a form inside the open panel. Each panel is ordinary DOM; only the open one is in the page.

## Accessibility

- Radix Tabs gives the whole pattern: `tablist` / `tab` / `tabpanel` roles, `aria-selected`, `aria-controls`, roving focus with arrow keys, Home and End (Left and Right swap in RTL), and a disabled tab skipped by the keyboard.
- The drawn tab paper, the crease and the shadows are aria-hidden. The active tab is also `aria-selected` and bold, so it never depends on color alone. Tab text is ink: 9:1 on the manila, 7.5:1 on a tab standing behind it.
- Windows high contrast replaces the drawn tabs with bordered buttons (the tabs carry a real border until their drawing exists and in forced colors), and the active tab fills with the system highlight color. The open panel is a tab stop and shows the standard focus ring.

Related: [tabs](tabs.md), [notebook](notebook.md), [index-card](index-card.md), [paper](paper.md). [All components](INDEX.md)

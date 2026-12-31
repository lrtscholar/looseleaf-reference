# Alert Dialog

A dialog that asks one question and will not go away until it is answered: no close button, no dismissing by clicking outside, focus starts on the safe answer. For risky questions it can be taped with hazard strips and given a red patch behind its icon.

![Alert Dialog examples](../screens/components/alert-dialog.jpg)

Open:

![Alert Dialog open](../screens/open/alert-dialog.jpg)

## Must know

- **Set:** On the content: `tone="danger"`, `size="sm"`
- **Watch:** The action button is terracotta unless you pass `variant="destructive"`
- **Keep:** Risky questions wear hazard-striped tape and a red patch behind the icon, so danger reads without the color.

```tsx
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete notebook</Button>
      </AlertDialogTrigger>
      <AlertDialogContent tone="danger">
        <AlertDialogHeader>
          <AlertDialogMedia tone="danger"><Icon name="trash" /></AlertDialogMedia>
          <AlertDialogTitle>Delete this notebook?</AlertDialogTitle>
          <AlertDialogDescription>All 48 pages will be gone for good.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Delete, sign out, discard a draft, cancel a plan. One question, two buttons, focus on the safe one.
- **Not for:** Forms, news, or anything that can be undone (use a toast with Undo).
- **Goes with:** sonner, button (destructive), seal

## How it behaves

- Same sheet drop and gray wash as dialog. Clicking outside does not close it.
- The confirm button repeats the trigger's words and color ("Delete notebook", red). Cancel is the plain white button.
- The small version leads with a round yellow face badge above the title.

![Opening](../screens/interactions/alert-dialog-open.jpg)

Timings used: fade 150 ms, sheet 300 ms.

Source: [`original/src/components/ui/alert-dialog.tsx`](../original/src/components/ui/alert-dialog.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/alert-dialog.json`

## Props

**`AlertDialog`** The root (Radix AlertDialog): `open`, `defaultOpen`, `onOpenChange`.

**`AlertDialogTrigger`** Opens it. Use `asChild` on a Button.

**`AlertDialogPortal`** Mounts the overlay and content in the body.

**`AlertDialogOverlay`** The lamp-lit dim. It scrolls the dialog if the screen is too short, so the sheet's shadow and tape are never clipped.

**`AlertDialogContent`** The sheet: a Paper that is also the alertdialog. It takes every Radix Content prop and these.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `"default" \| "sm"` | `"default"` | `sm` is a narrow, centered sheet with the buttons in two equal columns. |
| `tone` | `"default" \| "danger"` | `"default"` | `danger` tapes red-and-white hazard strips across the top corners. |
| `stock` | `StockName` | `"paper"` | What the sheet is made of. |
| `edge` | `EdgeSpec` | `"cut"` | Cut (CSS, no svg), torn, deckle, ... |
| `tilt` | `boolean \| number` | `true` | Small seeded tilt of the sheet; text stays upright; phones lay it flat. |
| `seed` | `string \| number` |  | Pins the hand. |

**`AlertDialogHeader`** Title and description; with a media it becomes two columns on larger screens.

**`AlertDialogTitle`** The question, in the script font. Required.

**`AlertDialogDescription`** The consequence, in plain words. Required.

**`AlertDialogMedia`** The picture beside the question: put an Icon or a Sticker in it. It sits on a hand-drawn round patch.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `tone` | `"default" \| "danger" \| "info"` | `"default"` | The patch color: highlighter, red pencil wash, sky. |
| `seed` | `string \| number` |  | Pins the hand. |

**`AlertDialogFooter`** The answers: stacked on phones, right-aligned from `sm`.

**`AlertDialogAction`** The confirming answer. A Button (asChild over Radix Action) that closes the dialog after its onClick.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `ButtonVariant` | `"default"` | Any Button variant; use `destructive` for irreversible actions. |
| `size` | `ButtonSize` | `"default"` | Any Button size. |

**`AlertDialogCancel`** The safe answer. A Button that closes the dialog; focus starts here.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `ButtonVariant` | `"outline"` | Any Button variant. |
| `size` | `ButtonSize` | `"default"` | Any Button size. |

## Examples to copy

- [Delete (danger)](../original/src/docs/examples/alert-dialog/01-delete-notebook.tsx): The risky question: hazard tape across the top corners, a red patch behind the icon, and a hatched destructive answer. Focus starts on Cancel.
- [Small](../original/src/docs/examples/alert-dialog/02-small.tsx): size=\"sm\": a narrow, centered sheet with the two answers in equal columns. Good for quick confirmations.
- [Media tones](../original/src/docs/examples/alert-dialog/03-media-tones.tsx): The round patch behind the media says what kind of question this is: highlighter for a plain confirmation, sky for information, red pencil for danger.
- [Async action (controlled)](../original/src/docs/examples/alert-dialog/04-async-delete.tsx): A confirmation that does real work: the action keeps the dialog open while it runs (preventDefault), disables both answers, then closes it and the page reports the result.
- [Are you absolutely sure?](../original/src/docs/examples/alert-dialog/50-are-you-sure.tsx): The shadcn demo with no extras: an outline trigger, a title, one paragraph and the two answers. Focus starts on Cancel, Escape closes it, a click on the backdrop does not, and focus returns to the trigger.

## Accessibility

- Radix AlertDialog: role=alertdialog with `aria-labelledby` and `aria-describedby` (always provide a title and description). Focus is trapped, the page behind is inert, and Escape cancels.
- Focus starts on the Cancel button, so an accidental Enter does the safe thing. Clicking outside does not dismiss it.
- The hazard tape and the media patch are decoration; the meaning is in the words and in the destructive button (hatched, not only red).
- With reduced motion the sheet simply appears; in `calm` density it is flat and untaped.

Related: [dialog](dialog.md), [button](button.md), [sheet](sheet.md), [sonner](sonner.md). [All components](INDEX.md)

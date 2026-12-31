# Attachment

A file handed over in a conversation: a slip clipped to the message, or a print taped up. Five states (idle, uploading, processing, error, done), a pencil progress bar and a remove button. The pencil traces the slip, dashes it while it is only a promise and goes red when it fails.

![Attachment examples](../screens/components/attachment.jpg)

## Must know

- **Set:** `state`: uploading, processing, error, done; `size`; `orientation`
- **Watch:** `AttachmentProgress value` draws the bar
- **Keep:** The slip's outline carries the state: dashed while it is only a promise, traced in pencil as it uploads, red when it fails. A paper clip holds the first slip; photos hang from tape.

```tsx
import { Icon } from "@/components/ui/icon"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentProgress,
  AttachmentTitle,
} from "@/components/ui/attachment"

export function Example() {
  return (
    <Attachment state="uploading">
      <AttachmentMedia>
        <Icon name="file-code" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>tags-list.tsx</AttachmentTitle>
        <AttachmentDescription>Uploading 42 %</AttachmentDescription>
        <AttachmentProgress value={42} aria-label="Upload progress" />
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Cancel upload"><Icon name="x" /></AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Files in chat and mail, upload lists, receipts on an expense, photos on a note.
- **Not for:** A file manager (use table or item).
- **Goes with:** prompt-input, message, dropzone, progress

## How it behaves

- A file row wears a small **paper clip over its top edge**. A photo is a taped print.
- **Hover a print**: the whole sheet, picture included, washes highlighter yellow while the tape stays put.
- **Hover the remove button**: only the small x gets a yellow dab. The row itself gets a darker outline.
- **Uploading**: the name pulses gently (2 s loop) and a marker-filled bar advances under it. When done, bar and pulse go and the line reads "Uploaded".
- **Error**: red pencil outline and text.

![Hover](../screens/interactions/attachment-hover.jpg)

Drawn states: rest, hover, focus. They switch by CSS, so never rebuild them with background colors.

Timings used: sheet 300 ms.

Source: [`original/src/components/ui/attachment.tsx`](../original/src/components/ui/attachment.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/attachment.json`

## Props

**`Attachment`** The root and the drawing: a `Paper` slip (horizontal) or a taped photo (vertical) behind the content, with a hand-traced outline on top. A finished slip carries a paper clip, a finished print a strip of tape.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `state` | `"idle" \| "uploading" \| "processing" \| "error" \| "done"` | `"done"` | Idle is a dashed empty slot with no paper, error is red pencil on a red wash, uploading and processing are the same slip with a second, looser pass and a pulsing title. |
| `size` | `"default" \| "sm" \| "xs"` | `"default"` | Padding and type size. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | A file chip, or a print with a caption in its white border. |
| `seed` | `string \| number` |  | Pins the hand. |

**`AttachmentGroup`** A row of attachments that scrolls sideways and snaps; padded so the clips, the tape and the focus rings are not cut off.

**`AttachmentMedia`** The tile a file's icon or thumbnail sits in: a paper-shade blob and a pencil loop, red in the error state. A bare glyph is held to 16 px (24 px in a print); a `Doodle` or `Sticker` keeps the size you give it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `variant` | `"icon" \| "image"` | `"icon"` | `image` frames a picture (`<img>`) that covers the tile; it is dimmed while the file is uploading or processing. |

**`AttachmentContent`** The title, description and progress bar.

**`AttachmentTitle`** The file name, bold, truncated; it pulses while the file is uploading or processing.

**`AttachmentDescription`** Size, type or a message; red in the error state.

**`AttachmentProgress`** The pencil bar: a ruled box with a hatched fill. The fill is drawn once at full length and clipped by CSS to the value, so progress never redraws it.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `value` | `number` |  | 0 to `max`. Undefined makes an indeterminate bar (the hatching pulses). |
| `max` | `number` | `100` | The value that means done. |

**`AttachmentActions`** A row for actions; in a vertical attachment it sits on the top right corner of the print.

**`AttachmentAction`** A ghost icon Button (remove, retry, download). Takes every Button prop.

**`AttachmentTrigger`** A button laid over the whole attachment to make it pressable (`asChild` for a link). Give it an `aria-label`. It draws the hover wash and, on keyboard focus, the blue ring round the whole attachment.

## Examples to copy

- [The five states](../original/src/docs/examples/attachment/01-states.tsx): Done (a clipped slip), uploading (a pencil bar), processing (the same bar, pulsing), error (red pencil and a retry) and idle (a dashed slot waiting for a file).
- [A live upload](../original/src/docs/examples/attachment/02-uploading.tsx): Progress is a CSS variable: the hatched fill is drawn once and clipped to the value, so a fast upload never redraws anything. The finished slip gets its clip and becomes pressable.
- [Prints on the wall](../original/src/docs/examples/attachment/03-prints.tsx): orientation=\"vertical\" is a photo with a white border, taped up. Put an `<img>` in the media; here a doodle stands in. A group scrolls sideways and snaps when its prints are wider than the box.

## Accessibility

- AttachmentProgress is a `role="progressbar"` with `aria-valuenow`/`min`/`max` (none while indeterminate). Inside an attachment it is named by the AttachmentTitle unless you give it an `aria-label` or `aria-labelledby`; on its own it needs one.
- An AttachmentTrigger covers the attachment and is the tab stop; the Action buttons above it (z-20) stay separately focusable. Label both: the file name is not enough for 'Remove'.
- The state is never only color: error is red pencil plus a red message plus (for you) a retry action; idle is dashed; done carries a clip.
- Sheets, outlines, clips and tape are aria-hidden and take no pointer events. Calm density hides the clip and the tape and traces a plain hairline.
- Error text is red on slip (4.8:1); titles are ink on slip (14:1).
- A finished chip carries a paper clip over its end. With no action beside it the content keeps clear of the clip (extra end padding), so a long title truncates before it, not under it.

Related: [prompt-input](prompt-input.md), [bubble](bubble.md), [message](message.md), [progress](progress.md), [card](card.md). [All components](INDEX.md)

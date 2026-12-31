# Dropzone

A patch of paper, stitched round its edge, that files can be dropped on or picked into. It checks type, size and count and tells you why a file was refused; it hands you File objects and shows them in a ruled list with thumbnails and progress lines. It uploads nothing: that part is yours.

![Dropzone examples](../screens/components/dropzone.jpg)

## Must know

- **Set:** `accept`, `maxSize`, `onDrop`; `file`, `progress`, `status` on items
- **Keep:** A stitched patch of paper: the stitching tightens and the icon wiggles when a file is over it.

```tsx
import * as React from "react"
import { Dropzone } from "@/components/ui/dropzone"

export function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  return <Dropzone accept="image/*" maxSize={5 * 1024 * 1024} maxFiles={4} files={files} onFilesChange={setFiles} />
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Uploads, imports, a profile picture.
- **Not for:** Tiny spaces (use a button with a file input).
- **Goes with:** attachment, field, progress

## How it behaves

- **Rest**: a dashed pencil box on slightly gray paper. "browse" is a blue link with a **wavy** underline.
- **Hover**: the whole box washes highlighter yellow, slightly outside its own dashes, the way a marker misses the line.
- **File held over it**: the dashes turn **blue and wiggle**, the wash gets stronger, the upload arrow is replaced by the **pencil mascot carrying a file**, and it lifts 3 px.
- **Dropped**: the box goes back to rest and the file is listed below, its thumbnail printed like a small photo, slightly turned, with a white border.
- **Wrong type**: a red pencil line names the file and the reason ("notes.zip is not a file type we take."). Files already accepted stay.
- **Required but empty**: sending the form turns the dashes red, with the message in red pencil underneath.

![States](../screens/interactions/dropzone-states.jpg)

![Required error](../screens/interactions/dropzone-required.jpg)

Drawn states: rest, hover, focus, open, invalid, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/dropzone.tsx`](../original/src/components/ui/dropzone.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/dropzone.json`

## Props

**`Dropzone`** The state and the layout (a flex column). Without children it is a `DropzoneArea` (icon, title, description), `DropzoneRejections` and `DropzoneList`. The accepted files are `File` objects; uncontrolled (`defaultFiles`) or controlled (`files` + `onFilesChange`, called with the whole list).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `accept` | `string \| string[]` |  | What the picker offers and what is accepted: `image/*`, `image/png`, `.pdf`, comma separated or an array. Extensions are checked case-insensitively. |
| `multiple` | `boolean` | `true` | `false`: one file, a new one replaces the old, extra files in one drop are refused. |
| `maxFiles / maxSize / minSize` | `number` |  | How many files in all, and the size limits in bytes. |
| `validator` | `(file: File) => FileError \| null` |  | Your own check per file; return `{ code, message }` to refuse it. |
| `messages` | `Partial<Record<code, string \| ((file) => string)>>` |  | Your words for the reasons (`file-invalid-type`, `file-too-large`, `file-too-small`, `too-many-files`), for translation. |
| `onDrop / onReject` | `(accepted, rejected) => void` |  | Called for every drop or pick with what was taken and what was not (each rejection has its `file` and `errors[{ code, message }]`). |
| `id / name / required` | `` |  | On the file input (`id` is for a Label). The accepted files are put in it (DataTransfer) so a plain <form> submits them, dropped ones included; a form reset empties the list with the input (or goes back to `defaultFiles`). |
| `disabled / invalid` | `boolean` |  | Pale dashed stitches, nothing happens / red stitches on a pink wash (also `aria-invalid` on the input). |

**`DropzoneArea`** The patch you drop on: a `<label>` (a click anywhere opens the picker) round the real, visually hidden file input (Tab reaches it, Enter and Space open the picker). Drawn as a paper-shade patch with a cut edge and an even running stitch a few pixels in (stitches of uneven length, even in calm); the stitches turn blue on a yellow wash while a file is over it, and the drawing wiggles. `inputProps` reaches the input.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `inputProps` | `InputHTMLAttributes` |  | `aria-label`, `capture`, `webkitdirectory`... |
| `seed` | `string \| number` |  | Pins the hand: the same seed always sews the same patch. |

**`DropzoneIcon`** The picture at the top: an upload arrow, or, while a file is over the zone, Stubby carrying a tied-up parcel (the `carry` pose). Pass children to draw your own.

**`DropzoneTitle`** "Drop files here or browse", the last word underlined in blue script. Pass your own words as children.

**`DropzoneDescription`** Small print. By default it states the limits the zone was given ("PNG, JPG up to 5 MB each, at most 3 files"); nothing is drawn if there are none.

**`DropzoneRejections`** Why files were refused, one line each, in a `role="alert"`. Cleared by the next clean drop.

**`DropzoneList`** The accepted files (`<ul>`, named "Selected files"), one `DropzoneItem` each. A function child draws the rows: `{(file, index) => <DropzoneItem file={file} progress={...} />}`. Renders nothing while empty.

**`DropzoneItem`** One file: a polaroid thumbnail for images (a little crooked) or a file icon, name, size, an optional highlighter progress line and status, and a remove button. The ruled pencil line under the row is the drawing; an error makes it red and wavy.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `file` (required) | `File` |  | The file to show. |
| `progress / status` | `number 0-100 / "idle" \| "uploading" \| "done" \| "error"` |  | Yours to drive from your upload. Uploading with a progress shows a `progressbar`. |
| `error` | `string` |  | Shown in red when `status` is "error". |
| `thumbnail` | `boolean` | `true` | Preview image files. |
| `onRemove / removeLabel` | `` |  | Replace the default removal; name the x. |

**`useDropzone`** The state for your own parts: `files`, `rejections`, `isDragOver`, `add(files)`, `remove(file)`, `clear()`, `open()`. Also exported: `formatBytes` and `matchesAccept`.

## Examples to copy

- [Drop or browse](../original/src/docs/examples/dropzone/01-default.tsx): Drag files over it (Stubby comes out with a sheet of paper), drop them, or click / Tab and press Enter to browse. Pick something that is not an image, or bigger than 2 MB, or a fifth file, and the reason appears in red.
- [Attach files, with progress](../original/src/docs/examples/dropzone/02-attach-with-progress.tsx): No upload is built in: you drive each row from your own request. Here a timer stands in for the network: rows fill their highlighter line, finish with a green tick, and one file is made to fail so you can see the red rule and its wavy line.
- [One file: a profile picture](../original/src/docs/examples/dropzone/03-avatar.tsx): multiple={false}: one file, a new one replaces the old. A narrow zone whose own content follows the state through useDropzone (here: the chosen picture as a taped polaroid).
- [Required, in a form](../original/src/docs/examples/dropzone/04-required-in-a-form.tsx): The zone is a plain form field: name puts the files in FormData, required stops the submit until one is chosen (the browser points at the input), and invalid draws the red stitches. Submit empty, then with a file.

## Accessibility

- The drop target is a `<label>` round a real `<input type="file">`: the input is a tab stop (visually hidden, never `display: none`), Enter and Space open the picker natively, the label's text is its name (override with `inputProps['aria-label']`), and a screen reader user never needs drag and drop.
- Keyboard focus shows the blue ring round the whole patch (the input is inside the labeled host). Drag state is only visual: the drop works for pointer users, the picker for everyone.
- Refusals are announced: `DropzoneRejections` is a `role="alert"` with one line per file and reason. The list is a named `<ul>`; each remove button is named "Remove <file>" and hands the focus to the zone when its row goes; a progress line is a `progressbar` with `aria-valuenow`.
- The state is never color alone: over is a thicker blue stitch on yellow with Stubby carrying a parcel; invalid is red stitches, `aria-invalid` and the alert; disabled is pale stitches and a disabled input.
- Reduced motion stops the wiggle and the icon's lift. Windows high contrast draws a real dashed border (solid while a file is over).
- Touch: the whole patch is the target (at least 160 px tall by default, 128 compact, 96 calm); rows are 40 px with a 28 px remove target.

Related: [input](input.md), [progress](progress.md), [empty](empty.md), [field](field.md). [All components](INDEX.md)

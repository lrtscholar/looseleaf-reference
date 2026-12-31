# Prompt input

The composer of a chat: a napkin strip with a writing line, an auto-growing textarea, room for attachments and a paper-plane send button that flies off when the message goes. Enter sends, Shift+Enter breaks the line, IME composition is left alone, and while a reply streams the button becomes a stop button. Slots for slash commands and @mentions, with no data of their own.

![Prompt input examples](../screens/components/prompt-input.jpg)

## Must know

- **Set:** `onSubmit(value)`, `status`: ready, submitted, streaming, error; `onStop`
- **Keep:** The send button is a paper plane that flies off as the message goes, and turns to stop while a reply streams.

```tsx
import { Icon } from "@/components/ui/icon"
import {
  PromptInput,
  PromptInputButton,
  PromptInputFooter,
  PromptInputBody,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputTools,
} from "@/components/ui/prompt-input"

export function Composer({ send, stop, status }: { send: (text: string) => void; stop: () => void; status: "ready" | "streaming" }) {
  return (
    <PromptInput onSubmit={(text) => send(text)} onStop={stop} status={status}>
      <PromptInputBody>
        <PromptInputTextarea aria-label="Message" />
      </PromptInputBody>
      <PromptInputFooter>
        <PromptInputTools>
          <PromptInputButton size="icon-sm" aria-label="Attach a file"><Icon name="paperclip" /></PromptInputButton>
        </PromptInputTools>
        <PromptInputSubmit />
      </PromptInputFooter>
    </PromptInput>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** AI chat, comments, quick capture.
- **Not for:** Long documents.
- **Goes with:** message-scroller, attachment, typing-indicator

## How it behaves

- The composer is a strip of **torn-edge paper**. There is no box around the text: a single pencil rule sits below it.
- **Focus**: that rule becomes a thick blue line. The outer paper does not get a loop.
- **Typing**: Send goes from dashed to solid terracotta.
- **Send** (Enter): the drawn **paper plane flies off** up and to the right, its box stays empty and dashed for a moment, then the plane returns (900 ms, `ll-plane`). The text is cleared at once and focus stays.

![Sending](../screens/interactions/prompt-input-send.jpg)

Drawn states: rest, focus, disabled. They switch by CSS, so never rebuild them with background colors.

Source: [`original/src/components/ui/prompt-input.tsx`](../original/src/components/ui/prompt-input.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/prompt-input.json`

## Props

**`PromptInput`** The form and the state: text (controlled or not), status, submit, stop, and the trigger word under the caret. It is a `Paper` (default stock `napkin`, crimped edge), so any Paper prop works.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onSubmit` | `(value: string, event: FormEvent) => void` |  | Called on Enter (or Ctrl/Cmd+Enter) and on the submit button. Not called when the text is empty, the chat is busy or the composer is disabled. |
| `value / defaultValue / onValueChange` | `string` |  | Controlled or uncontrolled text. An uncontrolled composer clears after a send (`clearOnSubmit`); a controlled one clears itself in `onSubmit`. |
| `status` | `"ready" \| "submitted" \| "streaming" \| "error"` | `"ready"` | `submitted` and `streaming` turn the send button into a stop button and block sending. Matches the status of common chat hooks. |
| `onStop` | `() => void` |  | Called by the stop button. |
| `disabled` | `boolean` | `false` | Nothing can be typed or sent; the writing line goes dashed. |
| `allowEmpty` | `boolean` | `false` | Allow an empty message (attachments only). |
| `lockWhileStreaming` | `boolean` | `false` | Make the text read-only while the reply streams. By default you can type the next message; sending waits. |
| `submitOn` | `"enter" \| "mod-enter"` | `"enter"` | `mod-enter` sends on Ctrl/Cmd+Enter and Enter is a new line. |
| `triggers` | `(string \| { char: string; atStart?: boolean })[]` |  | Characters that open a suggestion list at the start of a word: `"@"`, or `{ char: "/", atStart: true }` for commands only at the start of the message. |
| `onTriggerChange` | `(trigger \| null) => void` |  | Called when the word under the caret starts or stops being a trigger word. |

**`PromptInputAttachments`** A wrapping row above the text for attachment chips. Hidden while empty.

**`PromptInputBody`** The writing area. It draws the pencil line under the text and, while the textarea has focus, the same line again in blue felt.

**`PromptInputTextarea`** The textarea, set in the script font in blue felt (your hand). It grows with its text (`field-sizing`, with a script fallback for Firefox) up to `maxRows`, then scrolls. It carries `aria-controls` and `aria-activedescendant` while a suggestion list is open.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `minRows / maxRows` | `number` | `1 / 8` | Rows before it grows and the most it grows to. |
| `placeholder` | `string` | `"what are we making?"` |  |
| `name` | `string` | `"message"` | The form field name, so `new FormData(form)` works. |

**`PromptInputFooter`** The bottom row: tools on one side, the send button on the other.

**`PromptInputTools`** A group of tool buttons.

**`PromptInputButton`** A ghost `Button` (type button) for attach, voice, model. Give an icon-only one an `aria-label`.

**`PromptInputHint`** A line of quiet small print.

**`PromptInputSubmit`** Send, and stop. A paper plane that flies off on every send; a `type="button"` stop button while busy. Disabled and pencilled-in while the text is empty.

**`PromptInputSuggestions`** A slip above the composer, open while the caret is in a trigger word. A `role="listbox"`; it takes no focus (the caret stays in the textarea) and is driven from the textarea: Arrow keys move, Enter or Tab pick, Escape closes it for that word.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `trigger` | `string` |  | Only open for this trigger character, so `/` and `@` can each have a list. |
| `open` | `boolean` |  | Force it open or shut, for example `open={items.length > 0}`: a listbox without options is not valid. |

**`PromptInputSuggestion`** One `role="option"`. Highlighted with a highlighter swipe when active (hover or keyboard).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `onSelect` | `() => void` |  | Runs on click, Enter or Tab. The usual body is `replaceTrigger("/summarize")` from `usePromptInput()`. |
| `disabled` | `boolean` |  | Skipped by the arrow keys. |

**`usePromptInput`** The composer's state and actions inside it: `value`, `setValue`, `status`, `submit()`, `stop()`, `focus()`, `trigger` ({ char, query, from, to } or null), `replaceTrigger(text)`, `dismissTrigger()`.

## Examples to copy

- [The composer](../original/src/docs/examples/prompt-input/01-default.tsx): Type, press Enter and the paper plane flies. Shift+Enter breaks the line; the box grows with the text up to eight rows. The send button is pencilled in until there is something to send.
- [While a reply streams](../original/src/docs/examples/prompt-input/02-streaming.tsx): With status streaming the send button is a stop button and sending waits; you can keep typing the next message. `lockWhileStreaming` makes the text read-only instead.
- [Slash commands and @mentions](../original/src/docs/examples/prompt-input/03-commands-and-mentions.tsx): The composer knows no data. `triggers` says which characters open a list, `usePromptInput().trigger` gives the word being typed, and you render the choices. Arrows move, Enter or Tab pick, Escape closes.
- [With attachments](../original/src/docs/examples/prompt-input/04-attachments.tsx): Chips in the row above the text, a file button in the tools, a send that also works with no words when `allowEmpty` is set. Pick a file to add a chip; the remove button takes it away again.

## Accessibility

- Enter and Shift+Enter behave like every chat box; neither fires while an IME composition is open (`isComposing`, the composition events and the Safari keyCode 229 quirk are all checked).
- The textarea is named "Message" unless you label it (`aria-label`, `aria-labelledby`, or an `id` for a `<label htmlFor>`): a placeholder is not a name. While a suggestion list is open it exposes `aria-controls` and `aria-activedescendant`; the list is a `listbox` of `option`s with `aria-selected`.
- The submit button is named 'Send message' and, while busy, 'Stop generating' (and then it is a real `type="button"`). The form is deliberately not `aria-busy` (some screen readers would skip the textarea and the Stop button); it carries `data-status`. If the keyboard is on Stop when the reply ends, the focus moves back to the writing line.
- Status and errors are yours to announce (a live region in the chat); the composer keeps focus in the textarea after a send.
- The paper plane's flight is decoration: with reduced motion the animation ends on the plane at rest. Ink on the napkin is 14:1, the placeholder is graphite (5.9:1).

Related: [message-scroller](message-scroller.md), [attachment](attachment.md), [bubble](bubble.md), [textarea](textarea.md), [button](button.md). [All components](INDEX.md)

# Message

The row of a chat message: an avatar, a column with a header, the bubbles and a footer, aligned to the start or the end. Also MessageText, which sets a reply word by word so streaming text soaks in like wet ink.

![Message examples](../screens/components/message.jpg)

## Must know

- **Set:** `align="end"` for you; `streaming` on `MessageText`
- **Keep:** Streaming words soak in like wet ink, one after the other.

```tsx
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Message, MessageContent, MessageFooter, MessageHeader, MessageText } from "@/components/ui/message"

export function Example({ reply, streaming }: { reply: string; streaming: boolean }) {
  return (
    <Message>
      <MessageContent>
        <MessageHeader>Stubby</MessageHeader>
        <Bubble variant="muted">
          <BubbleContent>
            <MessageText streaming={streaming}>{reply}</MessageText>
          </BubbleContent>
        </Bubble>
        <MessageFooter>9:41</MessageFooter>
      </MessageContent>
    </Message>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Rows of a conversation, support threads, AI chat.
- **Not for:** Comments on a document (card or item).
- **Goes with:** bubble, avatar, message-scroller

## How it behaves

- Streamed words **soak into the paper**: each fades in like wet ink (520 ms) while older words stay still.
- Buttons on a message (download, copy) get the yellow wash only on hover.

![Attachment button](../screens/interactions/message-scroll.jpg)

Source: [`original/src/components/ui/message.tsx`](../original/src/components/ui/message.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/message.json`

## Props

**`MessageGroup`** A column of messages (gap 2).

**`Message`** One message row. `align="end"` reverses it and tells the bubbles inside to put their tail on that side.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `align` | `"start" \| "end"` | `"start"` | Which end of the row the message sits on. |

**`MessageAvatar`** Sits at the bottom of the row, beside the last bubble. Put an avatar, a mascot or a doodle in it.

**`MessageContent`** The column: header, bubbles, footer. Everything with a data-slot inside it follows the alignment.

**`MessageHeader`** The name and time above the bubbles, in the hand font.

**`MessageFooter`** Delivery notes under the bubbles (seen, edited, sent).

**`MessageText`** The words of a message as real text, set like a person wrote them: each word sits a hair off the baseline, some a shade lighter. While `streaming`, every word that arrives after the first render soaks in (dark and blurred, then dry in half a second) and a felt-tip caret rides after the last word.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `children` | `string` |  | The text so far. Newlines are kept. |
| `streaming` | `boolean` | `false` | Soak new words in and show the caret. |
| `jitter` | `boolean` | `true` | The per-word wobble (zero in calm density and with reduced motion). |
| `seed` | `string \| number` |  | Pins the wobble. |

## Examples to copy

- [A thread](../original/src/docs/examples/message/01-thread.tsx): Two speakers. The footer of the first message rides above the avatar, so the avatar keeps standing beside the last bubble.
- [Streaming text](../original/src/docs/examples/message/02-streaming.tsx): MessageText keeps the words already on the page and soaks each new word in as it arrives: dark and blurred at first, then dry. A felt-tip caret rides after the last word.
- [Names, times and receipts](../original/src/docs/examples/message/03-header-footer.tsx): Header and footer are quiet hand notes. A reaction chip and a tick make a message look lived in.
- [In your own hand](../original/src/docs/examples/message/04-your-own-hand.tsx): `pen=\"you\"` sets a bubble in blue felt and the script face. MessageText keeps its words plain inline text with a baseline offset and a lighter ink, so the tall last letters of a script face (d, l, e, !) are whole.
- [A Friday deploy](../original/src/docs/examples/message/50-demo.tsx): shadcn's `message-demo`: two speakers, avatars on the side of their message, a delivery note under the last of mine, a pair of muted bubbles with a reaction chip, and a typing marker to end. The photo avatars of the original are initials on marker here.
- [Avatar](../original/src/docs/examples/message/51-avatar.tsx): shadcn's `message-avatar`: MessageAvatar sits at the bottom of the row, on the side the message is aligned to (`align=\"end\"` moves it to the right). In a BubbleGroup the avatar stays beside the last bubble.
- [Group](../original/src/docs/examples/message/52-group.tsx): shadcn's `message-group`: consecutive messages from one sender. The earlier ones carry an empty MessageAvatar to hold the column, so the words line up and the face appears once, on the last.
- [Header and footer](../original/src/docs/examples/message/53-header-footer.tsx): shadcn's `message-header-footer`: MessageHeader names the sender above the bubble, MessageFooter holds a receipt below it. The header stays at the start whatever the alignment; the footer follows the message.
- [Actions](../original/src/docs/examples/message/54-actions.tsx): shadcn's `message-actions`: icon buttons in MessageFooter (copy, like, dislike), each with an `aria-label`, and a failed send with a retry. The thumbs are not drawn yet, so like and dislike wear a tick and a cross-out.
- [Attachment](../original/src/docs/examples/message/55-attachment.tsx): shadcn's `message-attachment`: an image attachment above the bubble that sent it (a polaroid under tape), and a PDF the reply hands back (a slip with a paper clip and a download button). The photograph is a sticker so the page needs no network.
- [Rich replies](../original/src/docs/examples/message/56-markdown.tsx): shadcn's `message-markdown`: the user's message stays plain text in a bubble; the assistant's reply goes in a `ghost` bubble, which has no frame, so rendered markdown (a list, bold, inline code) reads as a page. shadcn's docs render it with their own Markdown component, which is not part of the registry; the markup below is what such a renderer produces.

## Accessibility

- All parts are plain divs (as upstream). Put the transcript in a `role="log"` region, which MessageScrollerContent does for you.
- MessageText renders one span per word with normal spaces between them, so copy, paste, find-in-page and screen readers read it as ordinary text. The animation is a CSS one that reduced motion turns off; the words and the caret stay.
- Text in a right-to-left script (Hebrew, Arabic...) is not split into words. Such text is one plain span with `dir="auto"`, so the browser orders, joins and shapes it itself (no per-word wobble or soak; the caret stays).
- Header and footer are 14 px muted text (8.9:1 on paper).

Related: [bubble](bubble.md), [message-scroller](message-scroller.md), [marker](marker.md), [typing-indicator](typing-indicator.md), [prompt-input](prompt-input.md). [All components](INDEX.md)

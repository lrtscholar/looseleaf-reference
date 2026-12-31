# Avatar

A face, circled in felt tip. The picture is circled by a hand-drawn loop; without one the initials sit on a disc of marker in a stationery color chosen from the name. A status dot goes on the corner, and a group overlaps its faces and ends in a sketched "+3".

![Avatar examples](../screens/components/avatar.jpg)

## Must know

- **Set:** `size`: sm to xl, `ring`; `tone` on the fallback; `status` on the badge
- **Watch:** One tone per person, everywhere
- **Keep:** The face is circled by hand. With no picture, initials sit on a marker disc whose color comes from the name, so one person always has the same color. A group ends in a sketched "+3".

```tsx
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"

export function Example() {
  return (
    <AvatarGroup>
      <Avatar>
        <AvatarImage src="/ada.png" alt="Ada Lovelace" />
        <AvatarFallback name="Ada Lovelace" />
        <AvatarBadge status="online" />
      </Avatar>
      <Avatar>
        <AvatarFallback name="Jo Okafor" />
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  )
}
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** People in lists, headers, comments, assignees, chat.
- **Not for:** Logos or product images (use aspect-ratio).
- **Goes with:** item, message, badge, hover-card

## How it behaves

Source: [`original/src/components/ui/avatar.tsx`](../original/src/components/ui/avatar.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/avatar.json`

## Props

**`Avatar`** The Radix Avatar root, a round `span`. It does not clip (the picture and the disc round themselves, always as circles: the hand-drawn loop is a circle too, so a `rounded-lg` on the root, as some sidebar templates use, does not square the face) so the loop can bleed past its box. `data-size` is read by its parts.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `"sm" \| "default" \| "lg" \| "xl"` | `"default"` | 24, 32, 40 or 56 px. Anything else: give it a `size-*` class. |
| `ring` | `"ink" \| "you" \| "marker" \| "none"` | `"ink"` | The pen of the loop round the face: ink fine-liner, blue felt, a marker halo ("this one is current"), or none, which draws nothing (long lists). |
| `seed` | `string \| number` |  | Pins the hand of the loop. Default: derived from useId(). |

**`AvatarImage`** The picture (`<img>`, round, `object-cover`). Radix shows it once it has loaded and the fallback until then, or when it fails.

**`AvatarFallback`** The initials disc, shown while there is no picture.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `name` | `string` |  | The person's name: picks the color, makes the initials when there are no children, and is read out by screen readers in place of the letters. |
| `tone` | `"tomato" \| "tangerine" \| "lemon" \| "grass" \| "teal" \| "sky" \| "grape" \| "bubblegum"` |  | A color of your own instead of the one the name picks. |
| `delayMs` | `number` |  | Radix: wait this long before showing the fallback, to avoid a flash while the picture loads. |

**`AvatarBadge`** A dot on the corner of the face. Its size follows the avatar's; an icon child shows from `default` up.

| Prop | Type | Default | What it does |
|---|---|---|---|
| `status` | `"online" \| "away" \| "busy" \| "offline" \| "marker"` | `"marker"` | grass, tangerine, tomato, pencil gray, or the marker of the theme. Give it text for screen readers (`<span className="sr-only">online</span>`). |

**`AvatarGroup`** Overlaps its avatars by about a quarter of a face (a logical negative margin that follows `size`) and cuts each face out of the one under it with a 2 px ring in the card color. When the group sits on the page or another surface, name that color: `className="[--ll-avatar-group-ring:var(--background)]"`.

**`AvatarGroupCount`** A sketched dashed disc for "the rest": text (`+3`) or an icon. It matches the size of the group's avatars.

## Examples to copy

- [Photo and initials](../original/src/docs/examples/avatar/01-default.tsx): A picture circled by hand, and what shows while there is none: initials on a disc of marker whose color is chosen from the name. The four sizes are `sm`, `default`, `lg` and `xl`; `AvatarBadge` puts a status dot on the corner.
- [Color from the name](../original/src/docs/examples/avatar/02-colours.tsx): Give `AvatarFallback` a `name` and it makes the initials, picks one of eight stationery colors from the name (the same person is the same color everywhere) and lets a screen reader hear the full name instead of two letters. `ring` picks the pen of the loop, and `\"none\"` draws no loop for long lists.
- [Groups](../original/src/docs/examples/avatar/03-group.tsx): `AvatarGroup` overlaps faces and a paper-colored ring cuts each one out of the last (`--ll-avatar-ring` changes the color on a different surface). `AvatarGroupCount` is the sketched disc for everyone who did not fit; it takes text or an icon.
- [Team card](../original/src/docs/examples/avatar/04-team.tsx): A people list in a card: face, name, role, and a presence dot. Each face is a separate small drawing (the list is short); a list of hundreds would use `ring=\"none\"`.

## Accessibility

- The loop, the disc and the dot are aria-hidden decoration. Give the picture an `alt` (or `alt=""` next to the name in text), and give AvatarFallback a `name` so the person is read out instead of two letters.
- Color is never the only carrier: the initials say who, and the badge needs its own text for its meaning (online, busy). The initials are ink on a 62% marker, 5.5:1 or better on all eight colors.
- An avatar is not interactive. Wrap it in a Button or link yourself, and the hand-drawn loop then sits inside that control's focus ring.
- The same name is always the same color on the server and in the browser (a hash of the trimmed, lower-cased name), so nothing changes at hydration.
- Windows high contrast removes the drawings and keeps the picture or initials.

Related: [badge](badge.md), [card](card.md), [table](table.md), [tooltip](tooltip.md). [All components](INDEX.md)

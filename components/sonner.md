# Sonner

Toasts as slips of paper tossed onto the desk. A guest check for success, a pink sticky for errors, yellow for warnings, blue for news; stacked, swipeable, with drawn icons, action buttons, promise toasts and tape or a pin to hold them down. Built on the sonner package: you keep its `toast()` API.

![Sonner examples](../screens/components/sonner.jpg)

Open:

![Sonner open](../screens/open/sonner.jpg)

## Must know

- **Set:** `<Toaster position="top-center" />` once at the root; `toast.success("...", { description })`
- **Watch:** Never inside a sheet. On phones `top-center` (the bottom covers a tab bar), on desktops `bottom-right` (the top covers the title)
- **Keep:** Tossed onto the desk: guest check for success, pink sticky for error, yellow for warning, blue for news. Tape or pin holds it.

```tsx
// app/layout.tsx  (once)
import { Toaster } from "@/components/ui/sonner"

export default function Layout({ children }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  )
}

import { toast } from "sonner"

toast.success("Notebook saved", { description: "All 48 pages are safe." })

toast.promise(saveNotebook(), {
  loading: "Saving notebook…",
  success: "Saved",
  error: "Could not save",
})
```

That is enough to use it. The rest of this page is for looking things up.

## In an app

- **Use it for:** Saved, sent, undo, failed with retry.
- **Not for:** Errors people must act on (alert); anything over one line and a button.
- **Goes with:** button, alert

## How it behaves

- Six papers, one per meaning: plain slip, **green guest check** for success, **pink sticky** for error, yellow for warning, blue for news, and a slip with the drawing spinner for loading. Each has its own drawn icon and a slightly different tilt.
- New ones are tossed in and land on the pile; the ones below stay visible as colored edges, turned a little differently. Pointing at the pile spreads it.
- The front toast hides the text of the ones behind, so the pile reads as colored paper, not as clutter.

![Pile and spread](../screens/interactions/sonner-pile.jpg)

- **Gotcha, seen on the original**: put `<Toaster />` once at the root of the app. Every sheet of paper is its own layer (`isolation: isolate`), so a toaster placed inside one is trapped there and later parts of that page are drawn **over** the toast.

Timings used: press 90 ms, drop 340 ms, toss 440 ms.

Source: [`original/src/components/ui/sonner.tsx`](../original/src/components/ui/sonner.tsx). Install: `npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/sonner.json`

## Props

**`Toaster`** Mount it once near the root of the app. It wraps sonner's Toaster in unstyled mode and gives each toast the paper look with classes on sonner's own elements, so stacking, swiping, timers, hover-to-expand and the aria-live region are all sonner's. Every sonner prop works (`position`, `expand`, `visibleToasts`, `duration`, `gap`, `offset`, `closeButton`, `dir`, `hotkey`, `toastOptions`, `icons`, `id` ...).

| Prop | Type | Default | What it does |
|---|---|---|---|
| `decoration` | `"none" \| "tape" \| "pin"` | `"none"` | Hold every slip to the page with a strip of masking tape or a push-pin (drawn with CSS on the content box; hidden in calm density). |
| `portal` | `boolean` | `false` | Render the stack into `document.body`. The stack is `position: fixed`, so an ancestor with `container-type` (Tailwind's `@container`), `transform`, `filter` or `contain: layout` becomes its containing block and pins the toasts to that box instead of the window. Mount `<Toaster />` at the app root and you never need this; pass `portal` when it has to live inside such a wrapper. The stack appears after the first client render, and repeats the InkProvider's density, motion and theme. |
| `theme` | `"light" \| "dark" \| "system"` | `"light"` | Passed to sonner. There is no next-themes here; Looseleaf themes come from CSS variables and the InkProvider, so the slips follow them without a prop. |
| `icons` | `ToastIcons` |  | Override the drawn icons: success (circle-check), info, warning (triangle-alert), error (octagon-x), loading (loader-circle, spinning), close. |
| `toastOptions` | `ToastOptions` |  | Sonner's options. `classNames` are merged with ours (yours come last); `unstyled` stays on. |

**`toast`** Sonner's `toast()` re-exported for convenience: `toast(...)`, `toast.success/error/warning/info/loading/message/custom`, `toast.promise`, `toast.dismiss`. Importing it from "sonner" directly works the same.

**`useSonner`** Sonner's hook that returns the list of active toasts.

## Examples to copy

- [Types](../original/src/docs/examples/sonner/01-types.tsx): Six kinds of paper: a plain slip, a green guest check for success, a pink sticky for errors, yellow for warnings, blue for news, and a slip with a spinning loader. Each has its own drawn icon and a slightly different tilt.
- [Promise](../original/src/docs/examples/sonner/02-promise.tsx): toast.promise follows a request: one slip that starts as a loader, then turns into a success (or an error) paper when the promise settles. Pass a function for the message to use the result.
- [Action and undo](../original/src/docs/examples/sonner/03-undo.tsx): The real pattern: do the thing at once, then offer to take it back. The action is a highlighter-marked button (a Looseleaf Button also works as the label); the page updates when you press it.
- [Positions, tape and pin](../original/src/docs/examples/sonner/04-positions-and-fasteners.tsx): Six places to stack toasts (slips not on the right are dropped from above instead of tossed from the corner), and two ways to hold them down: masking tape or a push-pin.
- [Demo](../original/src/docs/examples/sonner/50-demo.tsx): Official `sonner-demo`: one button, one toast with a description and an Undo action. The slip is tossed onto the desk; Undo is a highlighted word, not a filled button. Official code mounts `<Toaster />` once at the app root; here the example mounts its own so it works on its own.
- [Types](../original/src/docs/examples/sonner/51-types.tsx): Official `sonner-types`: default, success, info, warning, error and a promise that goes from loading to success after two seconds. Each type is a different stock of paper (guest check, blue, yellow and pink stickies), so meaning never rests on color alone.

## Accessibility

- Sonner renders a polite aria-live region (`aria-label="Notifications alt+T"`); Alt+T focuses it so a keyboard user can reach the toasts, and hovering or focusing pauses the timers. Each type is its own icon shape and paper (guest check, pink, yellow, blue sticky), so color is never the only signal.
- Action and cancel are real buttons at least 24 px tall; the close button is named "Close toast". Keep toast text short and never put the only copy of an error in a toast that disappears: pair it with an inline message.
- Swipe to dismiss is a pointer shortcut only (sonner); every toast also closes with its close button, its action, its timer or `toast.dismiss()`.
- The toss-in uses the theme's `ll-toss` (`ll-drop` when the stack is not on the right) and collapses to nothing with reduced motion. In `calm` density the slips lose their tilt, tape and pin.
- Toasts are above dialogs and popovers on the z-scale and stay clickable while a modal is open.

Related: [alert](alert.md), [dialog](dialog.md), [button](button.md), [popover](popover.md). [All components](INDEX.md)

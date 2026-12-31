# sonner

- Six papers, one per meaning: plain slip, **green guest check** for success, **pink sticky** for error, yellow for warning, blue for news, and a slip with the drawing spinner for loading. Each has its own drawn icon and a slightly different tilt.
- New ones are tossed in and land on the pile; the ones below stay visible as colored edges, turned a little differently. Pointing at the pile spreads it.
- The front toast hides the text of the ones behind, so the pile reads as colored paper, not as clutter.

![Pile and spread](sonner-pile.jpg)

- **Gotcha, seen on the original**: put `<Toaster />` once at the root of the app. Every sheet of paper is its own layer (`isolation: isolate`), so a toaster placed inside one is trapped there and later parts of that page are drawn **over** the toast.

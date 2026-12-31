# Setup

Needs React 19, Tailwind CSS v4 and the `@/*` import alias. A browser from the last two years.

## A. Copy from a clone (works offline and with a private repo)

```bash
git clone --depth 1 https://github.com/lrtscholar/looseleaf-reference
node looseleaf-reference/tools/add-to-app.mjs ./my-app            # all components, engine, styles, extras
node looseleaf-reference/tools/add-to-app.mjs ./my-app --blocks login-01,inbox
```

It keeps files you have changed and prints the `npm install` line and the steps. Unused components are dropped by the bundler.

## B. One component by URL (public repo only)

```bash
npx shadcn@latest add https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/button.json
# or register once, then: npx shadcn@latest add @looseleaf/button
npx shadcn@latest registry add "@looseleaf=https://raw.githubusercontent.com/lrtscholar/looseleaf-reference/main/r/{name}.json"
```

`@looseleaf/looseleaf` installs everything and replaces your color tokens. The [r/](../r) folder is the original's registry with its links pointed at this repo, so it keeps working if the original site goes away.

## Wire it once

```css
/* src/index.css, the whole file */
@import "./styles/looseleaf.css";
@import "./styles/looseleaf-fixes.css"; /* small repairs, from extras/ */
```

```tsx
import { InkProvider } from "@/lib/ink/react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"

<InkProvider>
  <TooltipProvider><App /></TooltipProvider>
  <Toaster />
</InkProvider>
```

- Mount `Toaster` once, here at the root. Inside a sheet it would be trapped under later content.
- `looseleaf.css` already imports Tailwind and the fonts. Do not import Tailwind twice.
- Vite: put the alias in `vite.config.ts` and in both `tsconfig.json` and `tsconfig.app.json`.
- Next.js: put the provider in a client file (`"use client"`), and render it in `app/layout.tsx`.
- Monorepo, or components outside `src`: add `@source "../path"` to the CSS so Tailwind sees the classes.

`InkProvider` props: `density` (`comfortable`, `compact`, `calm`), `motion` (`system`, `reduced`), `tier` (`lo`, and `hi` for hero art), `textures`, `dir`, `theme`, `knobs`, `defs`, `patterns`.

## Check it worked

`<Button>Hello, paper</Button>` shows a solid terracotta block inside a felt-tip line.

| You see | Fix |
|---|---|
| A plain outlined box | `InkProvider` missing, or two copies of React |
| No grain | Content policy blocks `data:` images: allow `img-src data:` and inline styles |
| System font | `fonts.css` not found beside `looseleaf.css`, or the bundler dropped `styles/fonts` |
| Unstyled menus in portals | Your own portal: spread `useInkScope()` on its root |
| Tooltip error | `TooltipProvider` missing |
| Flat green desk | use `<Desk>`, or `textures={["linen"]}` with `ll-desk` |
| Classes missing | add `@source` |
| Tape cut off | a parent has `overflow-hidden`; give it padding or remove it |

## Run this repo

```bash
npm install
npm run lab              # http://localhost:5180/#/c/button  #/b/kanban-board  #/x/all  #/d/phone  #/s/flourishes
npm run check            # links, pictures, sizes, types
cd original && npm install && npm run dev   # the original documentation site, complete
```

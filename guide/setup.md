# Setup

Needs React 19, Tailwind CSS v4 and the `@/*` import alias. A browser from the last two years.

## A. Copy from a clone (works offline and with a private repo)

No app yet? The installer needs a `package.json`, so make one first: `npm create vite@latest my-app -- --template react-ts`. Empty `App.tsx`, delete `App.css`, and replace `index.css` with the two lines below. Then put `plugins: [react(), tailwindcss()]` and the alias in `vite.config.ts`.

```bash
git clone --depth 1 https://github.com/lrtscholar/looseleaf-reference
node looseleaf-reference/tools/add-to-app.mjs ./my-app            # all components, engine, styles, extras
node looseleaf-reference/tools/add-to-app.mjs ./my-app --blocks login-01,inbox
```

It brings the Blend icons too (`public/pencil`, 7 MB; the browser loads only those you show). More pictures: `--pictures lunch-box,thermos`. Without them: `--no-pictures`. It keeps files you have changed and prints the `npm install` line and the steps. **Updating later:** run it again with `--force`, or new files arrive beside old ones and do not fit. Unused components are dropped by the bundler; what stays is about 500 KB gzipped for a full app, because every icon and the ink engine come along.

The installer puts the extras in `@/components/extras`, and the demos import them from there, so demo files can be copied as they are (put them in `src/demo/`). If a demo names pictures from the 1,000, its first lines say which to add with `--pictures`.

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
@import "./styles/looseleaf-fixes.css"; /* small repairs, missing letters (£ € ° ø ß), paper that leaves */
```

```tsx
import { InkProvider } from "@/lib/ink/react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { PictureStyle } from "@/components/pencil/picture"

<InkProvider textures={["linen"]}>   {/* the desk's weave, for ll-desk on any element */}
  <PictureStyle>   {/* icons start as Blend */}
    <TooltipProvider><App /></TooltipProvider>
    <Toaster />
  </PictureStyle>
</InkProvider>
```

- Mount `Toaster` once, here at the root. Inside a sheet it would be trapped under later content.
- `looseleaf.css` already imports Tailwind and the fonts. Do not import Tailwind twice.
- Vite: the alias goes in `vite.config.ts` and in the tsconfig that covers `src`. A new Vite app has three tsconfigs: add the `paths` line to `compilerOptions` of `tsconfig.app.json`, or delete `tsconfig.app.json` and `tsconfig.node.json`, use the one below, and change `tsc -b` to `tsc` in the build script:

```ts
// vite.config.ts
import { fileURLToPath, URL } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
export default defineConfig({ plugins: [react(), tailwindcss()], resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } } })
```

```json
// tsconfig.json, when it is the only one
{ "compilerOptions": { "target": "ES2022", "lib": ["ES2023", "DOM", "DOM.Iterable"], "module": "ESNext", "moduleResolution": "Bundler", "jsx": "react-jsx", "strict": true, "noEmit": true, "skipLibCheck": true, "types": ["vite/client"], "paths": { "@/*": ["./src/*"] } }, "include": ["src"] }
```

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
| Flat green desk | `textures={["linen"]}` on `InkProvider`, or use `<Desk>` instead of `ll-desk` |
| A boxed question mark | no icon has that name: `node <this repo>/tools/names.mjs --check src` |
| £, € or ø in a serif | `looseleaf-fixes.css` is missing |
| Classes missing | add `@source` |
| Tape cut off | a parent has `overflow-hidden`; give it padding or remove it |

## Look at your own app

Run `npm install` once in this repo, then, with your app running:

```bash
node <this repo>/tools/shot.mjs 390x844 today.jpg http://localhost:5173 --before "click:text=Orders; wait:500"
node <this repo>/tools/film.mjs http://localhost:5173 tick.jpg --size 390x844 --click "[role=checkbox]" --clip main --at 0,150,300,500
```

Steps: `click:`, `fill:#name=Ada`, `key:Escape`, `hover:`, `scroll:#prices` or `scroll:600` (the page, or the sheet that scrolls inside it), `wait:500`. Each takes the first match that can be seen.

**Mockups side by side** for the person to choose from: `node <this repo>/tools/mockups.mjs mockups.jpg 390x844 "A. Name=http://localhost:5173/?mock=a" "B. Name=..."`. In your own Playwright scripts, wait 2 seconds before a picture.

## Run this repo

```bash
npm install
npm run lab              # http://localhost:5180/#/c/button  ?d=bakery#/orders  #/b/kanban-board  #/x/all  #/d/phone  #/s/flourishes
npm run check            # links, pictures, sizes, types
cd original && npm install && npm run dev   # the original documentation site, complete
```

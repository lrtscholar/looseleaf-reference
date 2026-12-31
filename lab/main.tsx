import { StrictMode, Suspense, lazy, type ComponentType } from "react"
import { createRoot } from "react-dom/client"
import "./lab.css"
import { InkProvider, InkTiles } from "@/lib/ink/react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Paper } from "@/components/ui/paper"

/**
 * Renders any example, block, extra or demo on its own, with no documentation chrome.
 *   #/c/button            every example of one component
 *   #/c/button/01-variants   one example
 *   #/b/kanban-board      one block, full window
 *   #/x                   the extras board        #/x/tab-bar   one extra
 *   #/d/phone             one demo        ?d=bakery#/orders   a demo that keeps its own address after the #
 *   #/art/<kind>          raw art (icons, doodles, stickers, stamps, mascots)
 *   #/s/<board>           a specimen board (states, stocks, ...)
 * Add ?density=calm or ?motion=reduced before the hash to force a mode.
 */
type Mod = { default: ComponentType; meta?: { title?: string; stage?: string; layout?: string; height?: number } }
const examples = import.meta.glob<Mod>("../original/src/docs/examples/*/*.tsx")
const blocks = import.meta.glob<Mod>("../original/src/docs/content/blocks/*.tsx")
const extras = import.meta.glob<Mod>("../extras/examples/*.tsx")
const demos = import.meta.glob<Mod>("../demos/*/index.tsx")
const boards = import.meta.glob<Mod>("./boards/*.tsx")

const q = new URLSearchParams(location.search)
const own = q.get("d")
const [kind, slug, file] = own ? ["d", own] : location.hash.replace(/^#\//, "").split("/")

function load(fn?: () => Promise<Mod>) {
  if (!fn) return () => <p className="p-8">Nothing at {location.hash}</p>
  return lazy(fn)
}

async function sheet(): Promise<ComponentType> {
  const keys = Object.keys(examples).filter((k) => k.includes(`/examples/${slug}/`) && (!file || k.endsWith(`/${file}.tsx`))).sort()
  const limit = Number(q.get("n") ?? 99)
  const mods = await Promise.all(keys.slice(0, limit).map((k) => examples[k]()))
  return () => (
    <div data-lab className="ll-desk flex min-h-screen flex-col gap-6 p-6">
      {mods.map((m, i) => (
        <section key={keys[i]} data-example={keys[i].split("/").pop()!.replace(".tsx", "")}>
          <h2 className="mb-2 font-hand text-[15px] font-bold">{m.meta?.title}</h2>
          {m.meta?.stage === "desk" || m.meta?.layout === "full" ? (
            <div className="relative [transform:translateZ(0)] flow-root" style={{ minHeight: m.meta?.height }}><m.default /></div>
          ) : (
            <Paper tilt={false} stock="dot-grid" shadow="slip" className="flex min-h-32 flex-wrap items-center justify-center gap-4 px-5 py-8"><m.default /></Paper>
          )}
        </section>
      ))}
    </div>
  )
}

async function pick(): Promise<ComponentType> {
  if (kind === "c") return sheet()
  if (kind === "b") return load(blocks[`../original/src/docs/content/blocks/${slug}.tsx`])
  if (kind === "x") return load(extras[`../extras/examples/${slug ?? "all"}.tsx`])
  if (kind === "d") return load(demos[`../demos/${slug}/index.tsx`])
  return load(boards[`./boards/${slug ?? kind}.tsx`])
}

const Page = await pick()
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <InkProvider density={(q.get("density") as "calm") ?? "comfortable"} motion={q.get("motion") === "reduced" ? "reduced" : "system"} textures={["linen", "mottle"]}>
      <TooltipProvider>
        <Suspense fallback={null}>{kind === "b" ? <div className="ll-desk min-h-screen"><Page /></div> : <Page />}</Suspense>
      </TooltipProvider>
    </InkProvider>
    <InkTiles tiles={["linen"]} />
  </StrictMode>,
)
if (!own) window.addEventListener("hashchange", () => location.reload())

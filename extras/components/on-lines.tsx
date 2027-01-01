"use client"

import * as React from "react"

import { ruleGeometry } from "@/lib/ink/paper/stocks"
import { useMergedRef } from "@/lib/ink/react"
import { cn } from "@/lib/utils"

/**
 * Puts words on the printed lines of the sheet they are in, like handwriting: any text size, any font, wrapped or not.
 *
 *   <Paper rules="ruled" className="ps-14 pe-5 pb-5"><OnLines><h2>…</h2><p>…</p></OnLines></Paper>
 *
 * Works in every sheet with lines (Paper with `rules`, Notebook, IndexCard, ClipboardPaper). Inside it, do not set line
 * heights or top paddings to fit the lines. Pictures, charts and buttons keep their size; the words after them find the next line.
 * `data-off-lines` on an element leaves it, and everything in it, alone.
 */
function OnLines({ ref, className, ...props }: React.ComponentProps<"div">) {
  const own = React.useRef<HTMLDivElement>(null)
  const merged = useMergedRef<HTMLDivElement>(own, ref)
  useIsoLayoutEffect(() => (own.current ? keepOnLines(own.current) : undefined), [])
  return <div data-slot="on-lines" ref={merged} className={cn("leading-7", className)} {...props} />
}

const useIsoLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

/** Distance between two lines and where the first printed one is, from the top of the sheet. */
interface Lines { pitch: number; first: number }

const GAP = 2.5 // the pen rests this far above the line; letters with tails cross it
// a plain <button> that is a row of words is laid on the lines like any other row
const OWN_SURFACE = "button[data-slot],button[data-ink-host],input,textarea,select,svg,img,canvas,video,[data-off-lines],[data-slot=button],[data-slot=badge],[data-slot=stamp],[data-slot=label-tag],[data-slot=paper],.ll-paper,.ll-stamp"

/** Reads the lines from the sheet itself, so that every kind of ruled paper, calm or not, works the same. */
function linesOf(sheet: HTMLElement): Lines | null {
  const layer = [...sheet.children].find((c) => c instanceof HTMLElement && c.dataset.slot === "paper-rules") as HTMLElement | undefined
  if (!layer) return null
  const split = (v: string) => v.split(/,(?![^(]*\))/).map((x) => x.trim().split(" "))
  const cs = getComputedStyle(layer), size = split(cs.backgroundSize), at = split(cs.backgroundPosition), repeat = split(cs.backgroundRepeat)
  const i = repeat.findIndex((r, k) => r[0] === "repeat-y" && parseFloat(size[k]?.[1]) >= 20)
  if (i < 0) { // drawn by hand: the lines are strokes, not a background
    if (cs.backgroundImage !== "none") return null
    const g = ruleGeometry("ruled")
    return { pitch: g.pitch, first: layer.offsetTop + g.first - g.offset }
  }
  const pitch = parseFloat(size[i][1]), y = layer.offsetTop + parseFloat(at[i][1]) - 0.45, start = layer.offsetTop + parseFloat(cs.paddingTop)
  let first = y + pitch
  while (first < start - 3) first += pitch
  if (repeat.some((r, k) => r[0] === "no-repeat" && !size[k][1]?.includes("%"))) first -= pitch // the red line of an index card carries the title
  return { pitch, first }
}

let size = 0 // of the words measured last
const pen = typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d")

/** First baseline of the words in `el`, measured on the sheet as it lies (a sheet may still be falling, or lie turned). */
function baseline(el: HTMLElement, sheet: HTMLElement, back: DOMMatrix): number | null {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const host = n.parentElement
    if (!host || !n.textContent?.trim()) continue
    const skip = host.closest(OWN_SURFACE)
    if (skip && el.contains(skip)) continue
    const range = document.createRange(); range.selectNodeContents(n)
    const r = [...range.getClientRects()].find((q) => q.width > 1)
    if (!r || (host !== el && getComputedStyle(host).position === "absolute")) continue
    const s = sheet.getBoundingClientRect(), cs = getComputedStyle(host)
    const middle = back.transformPoint(new DOMPoint(r.left + r.width / 2 - s.left - s.width / 2, r.top + r.height / 2 - s.top - s.height / 2)).y + sheet.offsetHeight / 2
    if (!pen) return null
    pen.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
    const m = pen.measureText("x")
    size = parseFloat(cs.fontSize)
    return middle + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2
  }
  return null
}

/** How the sheet lies on the screen, undone. */
function flatten(sheet: HTMLElement): DOMMatrix {
  let m = new DOMMatrix()
  for (let el: HTMLElement | null = sheet; el; el = el.parentElement) {
    const cs = getComputedStyle(el)
    if (cs.transform === "none" && cs.rotate === "none" && cs.scale === "none") continue
    const own = new DOMMatrix(cs.transform === "none" ? "" : cs.transform), [sx, sy = sx] = cs.scale === "none" ? [1] : cs.scale.split(" ").map(Number)
    m = new DOMMatrix().rotate(cs.rotate === "none" ? 0 : parseFloat(cs.rotate)).scale(sx, sy).multiply(own).multiply(m)
  }
  m.e = m.f = 0
  return m.is2D && m.a * m.d - m.b * m.c ? m.inverse() : new DOMMatrix()
}

const flows = (el: Element) => !/absolute|fixed/.test(getComputedStyle(el).position) && getComputedStyle(el).display !== "none"

/** Lays every block of words under `root` on the lines. Returns a function that undoes it. */
function layOnLines(root: HTMLElement): () => void {
  const sheet = root.closest<HTMLElement>(".ll-paper"), lines = sheet && linesOf(sheet)
  const undo: (() => void)[] = []
  if (!sheet || !lines || !sheet.offsetHeight) return () => {}
  const { pitch, first } = lines, back = flatten(sheet)
  const set = (el: HTMLElement, key: "lineHeight" | "paddingTop" | "paddingBottom" | "top" | "position" | "alignItems" | "minHeight" | "marginTop" | "marginBottom", v: string) => {
    const was = el.style[key]
    undo.push(() => { el.style[key] = was })
    el.style[key] = v
  }
  const place = (el: HTMLElement, push: boolean) => {
    for (let turn = 0; turn < 3; turn++) {
      const b = baseline(el, sheet, back)
      if (b === null) return
      const least = first - GAP - size * 0.72 < 13 ? Math.ceil((13 + GAP + size * 0.72 - first) / pitch) : 0 // large words keep clear of the top edge
      const k = Math.max(least, Math.ceil((b + GAP - first) / pitch - 0.01)), down = first + k * pitch - GAP - b, near = down > pitch - 5 && k > least ? down - pitch : down
      if (Math.abs(near) < 0.3) return
      if (!push || Math.abs(near) <= 5 || turn === 2) {
        const nearest = near > pitch / 2 && k > least ? near - pitch : near, cs = getComputedStyle(el)
        if (cs.position === "static") set(el, "position", "relative")
        return set(el, "top", `${(parseFloat(cs.top) || 0) + nearest}px`)
      }
      set(el, "paddingTop", `${parseFloat(getComputedStyle(el).paddingTop) + near}px`)
    }
  }
  const beside = (el: HTMLElement, middle: number) => {
    const r = el.getBoundingClientRect(), s = sheet.getBoundingClientRect()
    const now = back.transformPoint(new DOMPoint(r.left + r.width / 2 - s.left - s.width / 2, r.top + r.height / 2 - s.top - s.height / 2)).y + sheet.offsetHeight / 2
    if (Math.abs(now - middle) < 1) return
    const cs = getComputedStyle(el)
    if (cs.position === "static") set(el, "position", "relative")
    set(el, "top", `${(parseFloat(cs.top) || 0) + middle - now}px`)
  }
  const words = (el: Element) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim())
  const visit = (el: HTMLElement) => {
    if (el.matches(OWN_SURFACE) || !flows(el) || !el.textContent?.trim()) return
    const cs = getComputedStyle(el), kids = ([...el.children] as HTMLElement[]).filter(flows)
    const row = (/flex/.test(cs.display) && !cs.flexDirection.startsWith("column")) || (/grid/.test(cs.display) && cs.gridTemplateColumns.split(" ").length > 1)
    const stack = !words(el) && !row && !/table|inline/.test(cs.display) && kids.some((k) => !/^inline/.test(getComputedStyle(k).display))
    if (stack) return kids.forEach(visit)
    if (baseline(el, sheet, back) === null) return // only a field, a button or a picture
    const margin = ([...el.children] as HTMLElement[]).filter((k) => getComputedStyle(k).position === "absolute" && k.matches("span,time,b,small,p,i") && !k.matches(OWN_SURFACE)) // a time or a number out in the margin
    if (!row) { place(el, true); return margin.forEach((k) => place(k, false)) }
    if (/normal|center|stretch/.test(cs.alignItems)) set(el, "alignItems", "baseline") // everything in a row starts on its first line
    let tall = 0
    for (const k of kids) if (baseline(k, sheet, back) === null && k.offsetHeight > pitch) { // a button may reach over the lines beside it
      tall = Math.max(tall, k.offsetHeight); set(k, "marginTop", `${(pitch - k.offsetHeight) / 2}px`); set(k, "marginBottom", `${(pitch - k.offsetHeight) / 2}px`)
    }
    if (parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) <= 12) { set(el, "paddingTop", "0px"); set(el, "paddingBottom", "0px") }
    const lines = Math.ceil(Math.max(el.offsetHeight, tall) / pitch - 0.02) * pitch, before = parseFloat(cs.paddingTop) // whole lines, so that a list keeps one rhythm
    place(el, true)
    set(el, "minHeight", `${lines + parseFloat(getComputedStyle(el).paddingTop) - before}px`)
    margin.forEach((k) => place(k, false))
    {
      kids.forEach((k) => { if (!k.matches(OWN_SURFACE)) place(k, false) })
      const b = baseline(el, sheet, back)
      if (b !== null) kids.forEach((k) => { if (k.getBoundingClientRect().height <= pitch + 8 && !k.textContent?.trim()) beside(k, b - 5.5) }) // a tick box or an icon goes with the first row of words
    }
  }
  let title: HTMLElement | null = null
  for (const el of [root, ...root.querySelectorAll<HTMLElement>("*")]) {
    if (!(el instanceof HTMLElement) || el.closest(OWN_SURFACE)?.closest("[data-slot=on-lines]") === root) continue
    const cs = getComputedStyle(el), rows = Math.max(1, Math.ceil((parseFloat(cs.fontSize) * 0.9) / pitch))
    // large words that fit on one row stand on their line with the room above them, so the next words follow on the very next line
    if (rows > 1 && !title?.contains(el) && !/^inline/.test(cs.display) && el.offsetHeight < parseFloat(cs.fontSize) * 2 + parseFloat(cs.paddingTop)) {
      const opens = !title && baseline(root, sheet, back) === baseline(el, sheet, back) // nothing above them to keep clear of
      title = el; set(el, "paddingTop", opens ? "0px" : `${(rows - 1) * pitch}px`)
    }
    const lh = (title?.contains(el) ? 1 : rows) * pitch
    if (Math.abs(parseFloat(cs.lineHeight) - lh) > 0.1 || cs.lineHeight === "normal") set(el, "lineHeight", `${lh}px`)
    if (cs.display === "table-cell") { set(el, "paddingTop", "0px"); set(el, "paddingBottom", "0px") }
  }
  visit(root)
  return () => undo.reverse().forEach((f) => f())
}

/** Does it now and again whenever the words, the width or the fonts change. */
function keepOnLines(root: HTMLElement): () => void {
  let undo = layOnLines(root), width = root.offsetWidth, live = true
  const again = () => { if (live) { undo(); undo = layOnLines(root) } }
  // laid while the page was turning? Lay it again once everything above it lies still
  const still = () => { for (let el: HTMLElement | null = root; el; el = el.parentElement) for (const a of el.getAnimations?.() ?? []) if (a.effect?.getComputedTiming().endTime !== Infinity) a.finished.then(() => again(), () => again()) }
  requestAnimationFrame(still)
  const words = new MutationObserver(() => { again(); still() }), size = new ResizeObserver(() => { if (root.offsetWidth !== width) { width = root.offsetWidth; again() } })
  words.observe(root, { childList: true, characterData: true, subtree: true })
  size.observe(root)
  root.addEventListener("load", again, true)
  document.fonts?.ready.then(again)
  document.fonts?.addEventListener("loadingdone", again)
  return () => { live = false; words.disconnect(); size.disconnect(); root.removeEventListener("load", again, true); document.fonts?.removeEventListener("loadingdone", again); undo() }
}

export { OnLines, keepOnLines, layOnLines }

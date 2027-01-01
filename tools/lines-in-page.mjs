// Runs inside the page: where are the printed lines of every ruled sheet, and how far above its line does each row of words sit?
export function measureLines() {
  const still = document.createElement("style")
  still.textContent = "*,*::before,*::after{rotate:none!important;animation:none!important;transition:none!important}"
  document.head.append(still)
  const ctx = document.createElement("canvas").getContext("2d"), out = []
  const layers = (v) => v.split(/,(?![^(]*\))/).map((x) => x.trim())
  const rulesOf = (sheet) => {
    const own = [...sheet.children].find((c) => c.dataset.slot === "paper-rules")
    if (own) {
      const top = own.getBoundingClientRect().top, cs = getComputedStyle(own)
      if (own.querySelector("svg")) return { pitch: 28, at: top + 36.5, from: top }
      const size = layers(cs.backgroundSize), rep = layers(cs.backgroundRepeat), pos = layers(cs.backgroundPosition)
      const i = rep.findIndex((r, k) => r === "repeat-y" && parseFloat(size[k].split(" ")[1]) > 20)
      if (i < 0) return null
      const pitch = parseFloat(size[i].split(" ")[1])
      return { pitch, at: top + parseFloat(pos[i].split(" ")[1]) + pitch - 0.45, from: top + parseFloat(cs.paddingTop) - 2 }
    }
    const p = getComputedStyle(sheet).getPropertyValue("--pitch"), f = getComputedStyle(sheet).getPropertyValue("--first")
    if (sheet.matches(".ruled,.index,.pad") && p) return { pitch: parseFloat(p), at: sheet.getBoundingClientRect().top + (parseFloat(getComputedStyle(sheet, "::before").top) || 0) + (parseFloat(getComputedStyle(sheet).getPropertyValue("--lift")) || 0) + parseFloat(f) + 0.5, from: 0 }
    return null
  }
  for (const sheet of document.querySelectorAll(".ll-paper,.paper")) {
    const r = rulesOf(sheet); if (!r) continue
    const box = sheet.getBoundingClientRect(); if (!box.width || !sheet.checkVisibility()) continue
    const rows = [], walk = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT)
    for (let n; (n = walk.nextNode()); ) {
      const el = n.parentElement
      if (!n.data.trim() || el.closest(".ll-paper,.paper") !== sheet || el.closest("button[data-slot],button[data-ink-host],.tool,.link,[data-slot=button],.btn,svg,style,input,select,textarea,.sr-only,.sr,[data-slot=badge],[data-slot=label-tag],[data-slot=stamp],[data-slot=tape],[data-slot=sticker],[data-off-lines],.stamp,.flag")) continue
      if (!el.checkVisibility()) continue
      let loose = false; for (let p = el; p && p !== sheet; p = p.parentElement) if (getComputedStyle(p).position === "absolute" && !(p.matches("span,time,b,small,p,i") && p.closest("[data-slot=on-lines] li"))) loose = true
      if (loose) continue // a flag, a stamp or a note laid on top
      const cs = getComputedStyle(el); ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
      const m = ctx.measureText("x"), range = document.createRange(); range.selectNodeContents(n)
      let last = -99
      for (const q of range.getClientRects()) {
        if (!q.width || Math.abs(q.top - last) < 2) continue
        last = q.top
        const base = q.top + m.fontBoundingBoxAscent * (q.height / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent))
        if (base < r.from - 4) continue
        const k = Math.round((base + 2 - r.at) / r.pitch), d = r.at + k * r.pitch - base
        rows.push({ d: +d.toFixed(1), fs: parseFloat(cs.fontSize), lh: cs.lineHeight, text: n.data.trim().slice(0, 28) })
      }
    }
    if (rows.length) out.push({ sheet: sheet.dataset.slot || sheet.className.slice(0, 30), pitch: r.pitch, rows })
  }
  still.remove()
  return out
}

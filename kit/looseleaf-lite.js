/* Looseleaf for plain pages: the few movements CSS cannot start by itself. No dependencies. <script src="kit/looseleaf-lite.js" defer></script>
   LL.tally(el, 7)                      writes a count as strokes; call it again with 8 and only the new stroke is drawn
   LL.toast("Saved")                    a slip is tossed in. LL.toast("Trifle is off the list", { undo: () => putBack() })
   LL.leave(li, () => li.remove())      drops it off the desk, then calls back (at once with reduced motion)
   LL.confetti(row)                     a real finish, once
   LL.replay(el, "soak")                plays a class again, for a figure that changed
   LL.busy(button, "Saving")            words and a scribble, clicks ignored; LL.busy(button) puts it back
   LL.pen(el)                           a pen line under the words of el, drawn
   LL.lines(root)                       words sit on the lines of every .ruled, .index and .pad sheet. Runs by itself; call it for sheets added later
   data-in="drop"                       on any element: arrives when it is scrolled into view. LL.watch(root) for elements added later */
;(() => {
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches
  const wobble = [0, 1.1, -0.7, 0.6]
  const LL = {
    tally(el, count) {
      const old = Number(el.dataset.count ?? count), w = Math.max(1, Math.ceil(count / 5) * 40), strokes = []
      for (let i = 0; i < count; i++) {
        const g = Math.floor(i / 5) * 40, k = i % 5, o = wobble[k]
        strokes.push(`<path pathLength="1" ${i >= old ? `class="new" style="--n:${i - old}"` : ""} d="${k < 4 ? `M${g + 5 + k * 7 + o} ${3 + o}q${1.2 - o} 10 -.8 20` : `M${g} 19.5Q${g + 15} 13 ${g + 32} 5.5`}"/>`)
      }
      el.dataset.count = count
      el.innerHTML = `<svg class="tally" viewBox="0 0 ${w} 26" width="${w}" height="26" aria-hidden="true">${strokes.join("")}</svg>` + (el.closest("[aria-hidden]") ? "" : `<span class="sr">${count}</span>`)
    },
    toast(text, { undo, ms = 6000 } = {}) {
      let box = document.querySelector(".toasts")
      if (!box) { box = document.createElement("div"); box.className = "toasts"; box.setAttribute("role", "status"); document.body.append(box) }
      const slip = document.createElement("div"), words = document.createElement("span")
      slip.className = "paper toss"; words.textContent = text; slip.append(words)
      const go = () => slip.remove()
      if (undo) { const b = document.createElement("button"); b.type = "button"; b.className = "link"; b.textContent = "Undo"; b.onclick = () => { go(); undo() }; slip.append(b) }
      box.append(slip)
      const t = setInterval(() => { if (!slip.matches(":hover, :focus-within")) { clearInterval(t); go() } }, ms)
      return go
    },
    leave(el, done) {
      if (still()) return done()
      el.inert = true; el.classList.remove("drop", "toss", "pop"); el.classList.add("bin")
      el.addEventListener("animationend", (e) => e.target === el && done(), { once: true })
    },
    confetti(from) {
      if (still()) return
      const r = from.getBoundingClientRect(), colors = ["tomato", "lemon", "sky", "grass", "bubblegum", "tangerine"]
      for (let i = 0; i < 46; i++) {
        const s = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 150
        s.className = "confetti"; s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:var(--ll-${colors[i % 6]})`
        document.body.append(s)
        s.animate([{ transform: "rotate(0)" }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d - 90}px) rotate(${a * 200}deg)`, offset: 0.35, easing: "ease-in" }, { transform: `translate(${Math.cos(a) * d * 1.3}px, ${Math.sin(a) * d + 260}px) rotate(${a * 500}deg)`, opacity: 0 }], { duration: 1100 + Math.random() * 500, easing: "ease-out" }).onfinish = () => s.remove()
      }
    },
    replay(el, name) { el.classList.remove(name); void el.offsetWidth; el.classList.add(name) },
    busy(b, words) {
      if (words === undefined) { if (b._was !== undefined) b.innerHTML = b._was; delete b._was; return b.removeAttribute("aria-busy") }
      b._was ??= b.innerHTML; b.setAttribute("aria-busy", "true"); b.textContent = words
      b.insertAdjacentHTML("beforeend", '<svg class="busy" viewBox="0 0 34 12" aria-hidden="true"><path pathLength="1" d="M3 7c3-5 5-5 6 0s3 4 6-1 5-3 6 1 4 3 9-2"/></svg>')
    },
    pen(el) { el.classList.add("pen"); el.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 12C46 6 92 9 141 8s104-5 154 1"/></svg>') },
    lines(root = document) { root.querySelectorAll(".ruled, .index, .pad").forEach((el) => { if (!el._lines) el._lines = keepOnLines(el) }) },
    watch(root = document) { root.querySelectorAll("[data-in]:not(.shown)").forEach((el) => seen.observe(el)) },
  }
  // ---- words on printed lines; the same as extras/components/on-lines.tsx, which has the explanations ----
  const GAP = 2.5
  const OWN_SURFACE = ".tool,input,textarea,select,svg,img,canvas,video,[data-off-lines],.btn,.stamp,.flag,.flagged,.sr,.paper"
  function linesOf(sheet) {
    const cs = getComputedStyle(sheet), pitch = parseFloat(cs.getPropertyValue("--pitch")), first = parseFloat(cs.getPropertyValue("--first"))
    return pitch ? { pitch, first: first - (sheet.matches(".index") ? pitch : 0) } : null
  }
  let size = 0
  const pen = typeof document === "undefined" ? null : document.createElement("canvas").getContext("2d")
  function baseline(el, sheet, back) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const host = n.parentElement
      if (!host || !n.textContent?.trim()) continue
      const skip = host.closest(OWN_SURFACE)
      if (skip && el.contains(skip)) continue
      const range = document.createRange()
      range.selectNodeContents(n)
      const r = [...range.getClientRects()].find((q) => q.width > 1)
      if (!r || host !== el && getComputedStyle(host).position === "absolute") continue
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
  function flatten(sheet) {
    let m = new DOMMatrix()
    for (let el = sheet; el; el = el.parentElement) {
      const cs = getComputedStyle(el)
      if (cs.transform === "none" && cs.rotate === "none" && cs.scale === "none") continue
      const own = new DOMMatrix(cs.transform === "none" ? "" : cs.transform), [sx, sy = sx] = cs.scale === "none" ? [1] : cs.scale.split(" ").map(Number)
      m = new DOMMatrix().rotate(cs.rotate === "none" ? 0 : parseFloat(cs.rotate)).scale(sx, sy).multiply(own).multiply(m)
    }
    m.e = m.f = 0
    return m.is2D && m.a * m.d - m.b * m.c ? m.inverse() : new DOMMatrix()
  }
  const flows = (el) => !/absolute|fixed/.test(getComputedStyle(el).position) && getComputedStyle(el).display !== "none"
  function layOnLines(root) {
    const sheet = root.closest(".paper"), lines = sheet && linesOf(sheet)
    const undo = []
    if (!sheet || !lines || !sheet.offsetHeight) return () => {
    }
    const { pitch, first } = lines, back = flatten(sheet)
    const set = (el, key, v) => {
      const was = el.style[key]
      undo.push(() => {
        el.style[key] = was
      })
      el.style[key] = v
    }
    const place = (el, push) => {
      for (let turn = 0; turn < 3; turn++) {
        const b = baseline(el, sheet, back)
        if (b === null) return
        const least = first - GAP - size * 0.72 < 13 ? Math.ceil((13 + GAP + size * 0.72 - first) / pitch) : 0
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
    const beside = (el, middle) => {
      const r = el.getBoundingClientRect(), s = sheet.getBoundingClientRect()
      const now = back.transformPoint(new DOMPoint(r.left + r.width / 2 - s.left - s.width / 2, r.top + r.height / 2 - s.top - s.height / 2)).y + sheet.offsetHeight / 2
      if (Math.abs(now - middle) < 1) return
      const cs = getComputedStyle(el)
      if (cs.position === "static") set(el, "position", "relative")
      set(el, "top", `${(parseFloat(cs.top) || 0) + middle - now}px`)
    }
    const words = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim())
    const visit = (el) => {
      if (el.matches(OWN_SURFACE) || !flows(el) || !el.textContent?.trim()) return
      const cs = getComputedStyle(el), kids = [...el.children].filter(flows)
      const row = /flex/.test(cs.display) && !cs.flexDirection.startsWith("column") || /grid/.test(cs.display) && cs.gridTemplateColumns.split(" ").length > 1
      const stack = !words(el) && !row && !/table|inline/.test(cs.display) && kids.some((k) => !/^inline/.test(getComputedStyle(k).display))
      if (stack) return kids.forEach(visit)
      if (baseline(el, sheet, back) === null) return
      const margin = [...el.children].filter((k) => getComputedStyle(k).position === "absolute" && k.matches("span,time,b,small,p,i") && !k.matches(OWN_SURFACE))
      if (!row) {
        place(el, true)
        return margin.forEach((k) => place(k, false))
      }
      if (/normal|center|stretch/.test(cs.alignItems)) set(el, "alignItems", "baseline")
      let tall = 0
      for (const k of kids) if (baseline(k, sheet, back) === null && k.offsetHeight > pitch) {
        tall = Math.max(tall, k.offsetHeight)
        set(k, "marginTop", `${(pitch - k.offsetHeight) / 2}px`)
        set(k, "marginBottom", `${(pitch - k.offsetHeight) / 2}px`)
      }
      if (parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) <= 12) {
        set(el, "paddingTop", "0px")
        set(el, "paddingBottom", "0px")
      }
      const lines2 = Math.ceil(Math.max(el.offsetHeight, tall) / pitch - 0.02) * pitch, before = parseFloat(cs.paddingTop)
      place(el, true)
      set(el, "minHeight", `${lines2 + parseFloat(getComputedStyle(el).paddingTop) - before}px`)
      margin.forEach((k) => place(k, false))
      {
        kids.forEach((k) => {
          if (!k.matches(OWN_SURFACE)) place(k, false)
        })
        const b = baseline(el, sheet, back)
        if (b !== null) kids.forEach((k) => {
          if (k.getBoundingClientRect().height <= pitch + 8 && !k.textContent?.trim()) beside(k, b - 5.5)
        })
      }
    }
    let title = null
    for (const el of [...root.querySelectorAll("*")]) {
      if (!(el instanceof HTMLElement) || el !== root && el.closest(OWN_SURFACE) !== root) continue
      const cs = getComputedStyle(el), rows = Math.max(1, Math.ceil(parseFloat(cs.fontSize) * 0.9 / pitch))
      if (rows > 1 && !title?.contains(el) && !/^inline/.test(cs.display) && el.offsetHeight < parseFloat(cs.fontSize) * 2 + parseFloat(cs.paddingTop)) {
        const opens = !title && baseline(root, sheet, back) === baseline(el, sheet, back)
        title = el
        set(el, "paddingTop", opens ? "0px" : `${(rows - 1) * pitch}px`)
      }
      const lh = (title?.contains(el) ? 1 : rows) * pitch
      if (Math.abs(parseFloat(cs.lineHeight) - lh) > 0.1 || cs.lineHeight === "normal") set(el, "lineHeight", `${lh}px`)
      if (cs.display === "table-cell") {
        set(el, "paddingTop", "0px")
        set(el, "paddingBottom", "0px")
      }
    }
    for (const k of root.children) if (k instanceof HTMLElement) visit(k)
    return () => undo.reverse().forEach((f) => f())
  }
  function keepOnLines(root) {
    let undo = layOnLines(root), width = root.offsetWidth, live = true
    const again = () => {
      if (live) {
        undo()
        undo = layOnLines(root)
      }
    }
    const still = () => {
      for (let el = root; el; el = el.parentElement) for (const a of el.getAnimations?.() ?? []) if (a.effect?.getComputedTiming().endTime !== Infinity) a.finished.then(() => again(), () => again())
    }
    requestAnimationFrame(still)
    const words = new MutationObserver(() => {
      again()
      still()
    }), size2 = new ResizeObserver(() => {
      if (root.offsetWidth !== width) {
        width = root.offsetWidth
        again()
      }
    })
    words.observe(root, { childList: true, characterData: true, subtree: true })
    size2.observe(root)
    root.addEventListener("load", again, true)
    document.fonts?.ready.then(again)
    document.fonts?.addEventListener("loadingdone", again)
    return () => {
      live = false
      words.disconnect()
      size2.disconnect()
      root.removeEventListener("load", again, true)
      document.fonts?.removeEventListener("loadingdone", again)
      undo()
    }
  }
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("shown", e.target.dataset.in); seen.unobserve(e.target) } }), { rootMargin: "0px 0px -8% 0px" })
  const start = () => { LL.watch(); LL.lines() }
  document.documentElement.classList.add("ll-js")
  window.LL = LL
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", start) : start()
})()

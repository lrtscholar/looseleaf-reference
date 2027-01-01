/* Looseleaf for plain pages: the few movements CSS cannot start by itself. No dependencies. <script src="kit/looseleaf-lite.js" defer></script>
   LL.tally(el, 7)                      writes a count as strokes; call it again with 8 and only the new stroke is drawn
   LL.toast("Saved")                    a slip is tossed in. LL.toast("Trifle is off the list", { undo: () => putBack() })
   LL.leave(li, () => li.remove())      drops it off the desk, then calls back (at once with reduced motion)
   LL.confetti(row)                     a real finish, once
   LL.replay(el, "soak")                plays a class again, for a figure that changed
   LL.busy(button, "Saving")            words and a scribble, clicks ignored; LL.busy(button) puts it back
   LL.pen(el)                           a pen line under the words of el, drawn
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
    watch(root = document) { root.querySelectorAll("[data-in]:not(.shown)").forEach((el) => seen.observe(el)) },
  }
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("shown", e.target.dataset.in); seen.unobserve(e.target) } }), { rootMargin: "0px 0px -8% 0px" })
  document.documentElement.classList.add("ll-js")
  window.LL = LL
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", () => LL.watch()) : LL.watch()
})()

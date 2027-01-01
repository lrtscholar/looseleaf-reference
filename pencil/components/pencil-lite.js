// Colored-pencil pictures without React. Needs pencil.css and a folder holding drawn/ and pictures/.
//   <script src="pencil/pencil-lite.js" data-base="pencil/" defer></script>
//   <span class="pp" data-picture="squat" data-play style="width:96px;height:96px"></span>      data-play shows the movement
//   <span class="pp" data-picture="home" data-coloured="true" data-felt="kit/art/icons/house.svg" style="width:32px;height:32px"></span>
//   <button class="btn" data-picture-style="blend" aria-pressed="false">Blend</button>        blend (the start) | felt | pencil, remembered. data-initial="felt" on the script starts with another
// Change data-picture, data-coloured or data-play at any time and the picture follows. data-label="..." when no words beside it say the same.
(() => {
  const me = document.currentScript, base = (me?.dataset.base ?? "pencil/").replace(/\/?$/, "/"), KEY = "picture-style", ALL = ["felt", "blend", "pencil"]
  let style = me?.dataset.initial ?? "blend"; try { const s = localStorage.getItem(KEY); if (ALL.includes(s)) style = s } catch { /* private window */ }
  const img = (src, cls) => { const i = new Image(); i.alt = ""; i.draggable = false; if (cls) i.className = cls; i.src = src; return i }
  const draw = (el) => {
    const d = el.dataset, n = d.picture, k = style === "pencil" ? "" : ".felt"
    d.label ? (el.setAttribute("role", "img"), el.setAttribute("aria-label", d.label)) : el.setAttribute("aria-hidden", "true")
    if (style === "felt" && d.felt) return el.replaceChildren(img(d.felt))
    const at = (dir) => [...("coloured" in d ? [img(`${base}${dir}/${n}.line.webp`)] : []), img(`${base}${dir}/${n}${k}.webp`, "coloured" in d ? "pp-colour" : ""), ...("play" in d ? [img(`${base}drawn/${n}${k}${k ? "-move" : ".move"}.webp`, "pp-move")] : [])]
    const first = at("drawn"); el.replaceChildren(...first)
    first.find((i) => !i.classList.contains("pp-move")).onerror = () => el.replaceChildren(...at("pictures").filter((i) => !i.classList.contains("pp-move"))) // one of the 1,000
  }
  const all = () => { document.querySelectorAll("[data-picture]").forEach(draw); document.querySelectorAll("[data-picture-style]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pictureStyle === style))) }
  addEventListener("click", (e) => { const b = e.target.closest?.("[data-picture-style]"); if (!b) return; style = b.dataset.pictureStyle; try { localStorage.setItem(KEY, style) } catch { /* private window */ } all() })
  const start = () => { all(); new MutationObserver((l) => l.forEach((m) => m.type === "childList" ? m.addedNodes.forEach((n) => { if (n.nodeType === 1) [n, ...n.querySelectorAll("[data-picture]")].forEach((x) => x.dataset?.picture && draw(x)) }) : m.attributeName === "data-coloured" && m.oldValue !== null && m.target.childElementCount > 1 ? 0 : m.target.dataset.picture && draw(m.target))).observe(document.body, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ["data-picture", "data-coloured", "data-play"] }) }
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", start) : start()
})()

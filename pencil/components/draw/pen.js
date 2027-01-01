// The coloured-pencil hand. Turns a few lines of data into a drawing that sits beside Undoodle's pictures.
// The wobbling line and the baked pencil strokes follow Inkloop Rune's pen and pigment (MIT, see ../LICENSES).
// Works on any canvas 2D context, with no dependencies:  drawPencil(ctx, def, 256, { seed: "home", mode: "pencil" | "line" | "felt" })
export const INK = "#20232f"
/** [light, base, shade, deep]: sampled from the 1,000 pictures. Four tones each: the light plane, the body, and two hatched planes on the far side. */
export const COLORS = {
  red: ["#e0695c", "#cb4338", "#9f2c2b", "#6d1d26"], orange: ["#f09a55", "#dd6b2c", "#b04a20", "#7a3018"],
  yellow: ["#f6cf68", "#e3a92f", "#b87a1e", "#845214"], green: ["#8cb85a", "#4f8f3e", "#2f6636", "#1c4229"],
  moss: ["#bcc56a", "#8fa048", "#667a35", "#435427"], teal: ["#5fb4bf", "#2b8496", "#1b5c70", "#123e50"],
  sky: ["#b4d8f0", "#78aedb", "#4b82b9", "#305d90"], blue: ["#6d98dc", "#3a63b6", "#274588", "#1b2f60"],
  navy: ["#5a6a92", "#35416a", "#232c4c", "#171d33"], purple: ["#a583c4", "#6f4c98", "#4d326f", "#33204c"],
  pink: ["#f0aec0", "#dc7c9a", "#b25275", "#7e3554"], brown: ["#b58058", "#85563a", "#5f3b29", "#40271d"],
  tan: ["#e9c193", "#cd9a65", "#a27346", "#754f30"], cream: ["#fdf2d0", "#f4e1b2", "#d6b981", "#a98b5c"],
  white: ["#ffffff", "#fbf7ec", "#ccd6e4", "#a1afc6"], grey: ["#b9c4d1", "#8593a5", "#5e6b7f", "#414c5f"],
  black: ["#7a7c88", "#4a4b58", "#31323e", "#1f202a"],
  skin1: ["#fbdcc0", "#f0bd98", "#cf8f6d", "#a0664b"], skin2: ["#dfab7e", "#c4875a", "#98603d", "#6e4229"], skin3: ["#a8714d", "#82502f", "#5d3722", "#3e2417"],
}
/** Looseleaf's own accents, for the felt-tip version of the same drawing. */
export const FELT = { red: "#e8483a", orange: "#f08c3a", yellow: "#f6c945", green: "#6db56a", moss: "#b9c77a", teal: "#3aa6a0", sky: "#b5daf2", blue: "#4aa8e8", navy: "#5b6c94", purple: "#9a7bd0", pink: "#f28ab2", brown: "#b98a5e", tan: "#dcb88a", cream: "#fbeecb", white: "#ffffff", grey: "#b4bac2", black: "#5d5a57", skin1: "#f8d5b8", skin2: "#d6a273", skin3: "#9c6a48" }
const TAU = Math.PI * 2
const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }
const rng = (seed) => { let s = hash(seed); return (a = 0, b = 1) => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return a + ((b - a) * s) / 4294967296 } }

/** Path text to point lists. M L l Q C Z, `O cx cy rx [ry]` a circle by hand, `E cx cy rx ry from to` an arc. The same language as Looseleaf's own drawings. */
export function points(d) {
  const tok = d.match(/[MLlQCOEZ]|-?(?:\d+\.?\d*|\.\d+)/g) ?? [], out = []
  const bad = d.replace(/[MLlQCOEZ]|-?(?:\d+\.?\d*|\.\d+)/g, "").replace(/[\s,]/g, "")
  if (bad) throw new Error(`Path uses "${bad}". Only M L l Q C Z O E exist.`)
  let cur, x = 0, y = 0, i = 0
  const n = () => { const v = parseFloat(tok[i++]); if (!Number.isFinite(v)) throw new Error(`Numbers missing in "${d}"`); return v }
  const more = () => i < tok.length && !/[A-Za-z]/.test(tok[i])
  const go = (u, v) => { const k = Math.max(1, Math.ceil(Math.hypot(u - x, v - y) / 0.8)); for (let j = 1; j <= k; j++) cur.p.push([x + ((u - x) * j) / k, y + ((v - y) * j) / k]); x = u; y = v }
  const start = (u, v) => { out.push((cur = { p: [[u, v]], closed: false })); x = u; y = v }
  const curve = (f, len) => { const k = Math.max(5, Math.ceil(len / 0.8)); for (let j = 1; j <= k; j++) cur.p.push(f(j / k)); [x, y] = cur.p.at(-1) }
  while (i < tok.length) {
    const c = tok[i++]
    if (c === "M") { start(n(), n()); while (more()) go(n(), n()) }
    else if (c === "L") while (more()) go(n(), n())
    else if (c === "l") while (more()) go(x + n(), y + n())
    else if (c === "Q") while (more()) { const [a, b, u, v, p, q] = [n(), n(), n(), n(), x, y]; curve((t) => [(1 - t) ** 2 * p + 2 * t * (1 - t) * a + t * t * u, (1 - t) ** 2 * q + 2 * t * (1 - t) * b + t * t * v], Math.hypot(a - p, b - q) + Math.hypot(u - a, v - b)) }
    else if (c === "C") while (more()) { const [a, b, e, f, u, v, p, q] = [n(), n(), n(), n(), n(), n(), x, y]; curve((t) => { const s = 1 - t; return [s ** 3 * p + 3 * s * s * t * a + 3 * s * t * t * e + t ** 3 * u, s ** 3 * q + 3 * s * s * t * b + 3 * s * t * t * f + t ** 3 * v] }, Math.hypot(a - p, b - q) + Math.hypot(e - a, f - b) + Math.hypot(u - e, v - f)) }
    else if (c === "O") { const [a, b, r] = [n(), n(), n()], s = more() ? n() : r; start(a + r * Math.cos(-2.2), b + s * Math.sin(-2.2)); curve((t) => [a + r * Math.cos(t * TAU - 2.2), b + s * Math.sin(t * TAU - 2.2)], TAU * Math.max(r, s)); cur.closed = true }
    else if (c === "E") { const [a, b, r, s, f, g] = [n(), n(), n(), n(), (n() * Math.PI) / 180, (n() * Math.PI) / 180], at = (t) => [a + r * Math.cos(f + (g - f) * t), b + s * Math.sin(f + (g - f) * t)]; if (!cur || cur.closed || Math.hypot(at(0)[0] - x, at(0)[1] - y) > 0.8) start(...at(0)); curve(at, Math.abs(g - f) * Math.max(r, s)) }
    else if (c === "Z") { go(...cur.p[0]); cur.closed = true }
  }
  return out
}

/** A bent tube (arm, leg, rope, handle) as a closed path: `tube("M10 10 L20 30 L12 44", 7)`. Width may be [start, end], or more, evenly spread: [7, 5, 5.4, 3.4] is a leg with a knee and a calf. */
export function tube(d, width) {
  const ws = Array.isArray(width) ? width : [width, width], w0 = ws[0]
  let p = points(d)[0].p
  for (let r = 0; r < Math.round(w0); r++) p = p.map((q, i) => (i && i < p.length - 1 ? [(p[i - 1][0] + 2 * q[0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * q[1] + p[i + 1][1]) / 4] : q))
  const half = (i) => { const u = (i / (p.length - 1)) * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(u)); return (ws[j] + (ws[j + 1] - ws[j]) * (u - j)) / 2 }, dir = (i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]) }
  const side = (s) => p.map((q, i) => { const a = dir(i) + (s * Math.PI) / 2; return [q[0] + Math.cos(a) * half(i), q[1] + Math.sin(a) * half(i), half(i)] }).filter(([x, y, h]) => p.every((q) => Math.hypot(q[0] - x, q[1] - y) > h * 0.94))
  const cap = (i, a) => [-60, -30, 0, 30, 60].map((g) => [p[i][0] + Math.cos(a + (g * Math.PI) / 180) * half(i), p[i][1] + Math.sin(a + (g * Math.PI) / 180) * half(i)])
  const ring = [...side(-1), ...cap(p.length - 1, dir(p.length - 1)), ...side(1).reverse(), ...cap(0, dir(0) + Math.PI)]
  return "M" + ring.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L") + " Z"
}

/** Everything as plain pieces: tubes become outlines. Used by the pen and by the felt version. */
export const flat = (def) => def.parts.map((q) => (q[0] === "t" ? ["p", q[1], tube(q[2], q[3]), q[4]] : q))

const wob = (p, closed, amp, roll) => {
  const f = [roll(0.05, 0.09), roll(0.16, 0.25)], o = [roll(0, 9), roll(0, 9), roll(0, 9), roll(0, 9)]
  let s = 0
  return p.map((q, i) => {
    if (i) s += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1])
    const e = closed ? 1 : Math.min(1, i / 3, (p.length - 1 - i) / 3)
    return [q[0] + amp * e * (Math.sin(s * f[0] * TAU + o[0]) * 0.55 + Math.sin(s * f[1] * TAU + o[1]) * 0.4) + roll(-0.1, 0.1) * amp, q[1] + amp * e * (Math.cos(s * f[0] * TAU + o[2]) * 0.55 + Math.sin(s * f[1] * TAU + o[3]) * 0.4) + roll(-0.1, 0.1) * amp]
  })
}

export function drawPencil(ctx, def, px, { seed = "a", weight = def.weight ?? 1, mode = "pencil" } = {}) {
  const G = def.grid ?? 64, pad = def.pad ?? 0, k = px / (G + 2 * pad), // pad: air around, for a drawing that needs all 64
    layer = () => { const c = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(px, px) : Object.assign(document.createElement("canvas"), { width: px, height: px }); const x = c.getContext("2d"); x.scale(k, k); x.translate(pad, pad); x.lineCap = x.lineJoin = "round"; return x }
  const colour = mode === "pencil", roll = rng(seed), W = 1.4 * weight
  const trace = (c, sub) => { c.moveTo(...sub.p[0]); for (const q of sub.p.slice(1)) c.lineTo(...q); if (sub.closed) c.closePath() }
  const shape = (subs, c) => { c.beginPath(); subs.forEach((s) => trace(c, s)) }
  const raw = (c, src, dx = 0, dy = 0, op = "source-over") => { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = op; c.drawImage(src.canvas, dx * k, dy * k); c.restore() }
  // pencil strokes, leaning like a right-handed person's, over the whole box of the piece
  const scribble = (c, [x0, y0, x1, y1], tones, { gap = 0.62, w = [0.5, 1.15], a = [0.35, 0.8], lean = -0.95 } = {}) => {
    const h = y1 - y0 + 4, run = h / Math.tan(-lean)
    for (let x = x0 - run - 2; x < x1 + 2; x += gap * roll(0.6, 1.4)) for (let t = 0; t < 1;) {
      const u = Math.min(1, t + roll(4, 15) / h), f = (v) => [x + run * v + roll(-0.25, 0.25), y1 + 2 - h * v]
      c.strokeStyle = tones[Math.floor(roll(0, tones.length))]; c.globalAlpha = roll(...a); c.lineWidth = roll(...w)
      c.beginPath(); c.moveTo(...f(t)); c.lineTo(...f(u)); c.stroke(); t = u === 1 ? 1 : u - roll(0, 0.05)
    }
    c.globalAlpha = 1
  }
  const fill = (color, d, o = {}) => {
    if (!colour) { ctx.fillStyle = "#fdfaf2"; shape(points(d).map((s) => ({ ...s, closed: true })), ctx); ctx.fill("evenodd")
      if (mode === "line") return // drawn, not coloured in yet
      const c = layer(), m = layer(); shape(points(d).map((s) => ({ ...s, closed: true, p: wob(s.p, true, 0.5, roll) })), m); m.fill("evenodd") // felt: one flat colour that misses the line on the upper left
      c.fillStyle = FELT[color]; c.fillRect(-4, -4, G + 8, G + 8); raw(c, m, 0.8, 0.8, "destination-in"); raw(c, m, 0, 0, "destination-in"); raw(ctx, c); return }
    const tone = COLORS[color]; if (!tone) throw new Error(`No colour "${color}". There are: ${Object.keys(COLORS).join(", ")}`)
    const [light, base, shade, deep] = tone, subs = points(d), all = subs.flatMap((s) => s.p)
    const box = [Math.min(...all.map((q) => q[0])), Math.min(...all.map((q) => q[1])), Math.max(...all.map((q) => q[0])), Math.max(...all.map((q) => q[1]))]
    const size = Math.min(box[2] - box[0], box[3] - box[1]), c = layer(), m = layer(), pale = color === "white" || color === "cream"
    // the mask: the shape, plus stroke ends that run over the line on the far side
    shape(subs.map((s) => ({ ...s, closed: true, p: wob(s.p, true, 0.35, roll) })), m); m.fill("evenodd"); m.lineWidth = 0.5; m.stroke()
    if (!pale) for (const s of subs) for (let i = 0; i < s.p.length; i += 2) if (roll() < 0.5) { const [x, y] = s.p[i]; m.lineWidth = 0.55; m.globalAlpha = 0.75; m.beginPath(); m.moveTo(x - 0.5, y + 0.7); m.lineTo(x + roll(0.5, 1.1), y - roll(0.7, 1.5)); m.stroke() }
    c.fillStyle = base; c.fillRect(-4, -4, G + 8, G + 8)
    scribble(c, box, pale ? [light, base, light] : [light, base, base, shade], { a: pale ? [0.2, 0.5] : [0.25, 0.6] })
    if (!pale) scribble(c, box, ["#fff6e2"], { gap: 2.1, w: [0.25, 0.5], a: [0.18, 0.5] })
    const plane = (tones, dx, dy, opt) => { if (dx === 0 && dy === 0) return; const s = layer(); s.fillStyle = tones[0]; s.globalAlpha = opt.flat; s.fillRect(-4, -4, G + 8, G + 8); s.globalAlpha = 1; scribble(s, box, tones, opt); raw(s, m, 0, 0, "destination-in")
      const cutter = layer(); raw(cutter, m, dx, dy); cutter.lineWidth = 0.6; raw(s, cutter, 0, 0, "destination-out"); raw(c, s) }
    const sh = o.shade ?? 1, u = Math.min(5, size * 0.2) * sh
    if (sh && size > 3) {
      plane([light], u * 0.75, u * 0.75, { flat: pale ? 0.7 : 0.5, gap: 1, a: [0.1, 0.3] })
      plane([shade, shade, base], -u * 1.5, -u * 1.05, { flat: pale ? 0.45 : 0.55, a: [0.25, 0.6] })
      if (size > 9) plane([deep, shade], -u * 0.7, -u * 0.5, { flat: pale ? 0.3 : 0.5, a: [0.25, 0.55] })
      if (size > 12) plane([INK], -u * 0.85, -u * 0.6, { flat: 0, gap: 1.5, w: [0.2, 0.38], a: [0.35, 0.65] })
    }
    raw(c, m, 0, 0, "destination-in"); raw(ctx, c)
  }
  const line = (d, w = 1, color = INK, closed) => { for (const s of points(d)) for (const [amp, a, f] of [[0.3, 1, 1], [0.5, 0.75, 0.5]]) { // two passes: a firm line and a looser one that leaves it now and then
    const p = wob(s.p, s.closed || closed, amp, roll), W1 = W * w * f; ctx.strokeStyle = color; ctx.globalAlpha = a
    for (let i = 0; i < p.length - 1; i += 3) { ctx.beginPath(); ctx.lineWidth = W1 * roll(0.82, 1.14); ctx.moveTo(...p[i]); for (let j = i + 1; j <= Math.min(i + 3, p.length - 1); j++) ctx.lineTo(...p[j]); ctx.stroke() }
    ctx.globalAlpha = 1 } }
  ctx.save(); ctx.scale(k, k); ctx.translate(pad, pad); ctx.lineCap = ctx.lineJoin = "round"
  for (const q of flat(def)) {
    if (q[0] === "ground") { if (!colour) continue; const [, x, y, rx] = q; ctx.save(); for (let i = 0; i < rx * 0.9; i++) { const t = roll(-1, 1), yy = y + t * 1.5, half = rx * Math.sqrt(1 - t * t) * roll(0.3, 0.8), cx = x + roll(-0.4, 0.4) * rx; ctx.strokeStyle = "#8f97bd"; ctx.globalAlpha = roll(0.15, 0.42); ctx.lineWidth = roll(0.5, 1); ctx.beginPath(); ctx.moveTo(cx - half, yy); ctx.lineTo(cx + half, yy + roll(-0.3, 0.3)); ctx.stroke() } ctx.restore() }
    else if (q[0] === "p") { fill(q[1], q[2], q[3]); if (q[3]?.line !== 0) line(q[2], q[3]?.line ?? 1, INK, true) }
    else if (q[0] === "f") fill(q[1], q[2], { shade: 0, ...q[3] })
    else if (q[0] === "s") line(q[1], q[2] ?? 0.8)
    else if (q[0] === "c") { const t = COLORS[q[1]]; line(q[2], q[3] ?? 1, colour ? t[1] : mode === "felt" ? FELT[q[1]] : INK) }
    else if (q[0] === "d") { ctx.fillStyle = INK; shape(points(`O${q[1]} ${q[2]} ${q[3] ?? 1}`), ctx); ctx.fill() }
    else if (q[0] === "g") { if (mode === "line") continue; ctx.save(); ctx.globalAlpha = 0.95; ctx.strokeStyle = "#fffdf5"; ctx.lineWidth = q[2] ?? 1.3; shape(points(q[1]), ctx); ctx.stroke(); ctx.restore() }
    else throw new Error(`No part "${q[0]}". There are: p f t s c d g ground`)
  }
  ctx.restore()
}

/** Moves, turns (degrees) and scales a path of M L Q C Z, so a pair can share one shape: put("M-5 0 L5 0", 32, 40, 15, 1.2). */
export const put = (d, x, y, turn = 0, s = 1) => { const r = (turn * Math.PI) / 180, c = Math.cos(r) * s, n = Math.sin(r) * s; return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${(x + a * c - b * n).toFixed(1)} ${(y + a * n + b * c).toFixed(1)}`) }

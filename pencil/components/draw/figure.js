// A person doing something, from the joints. Every exercise uses it, so they are one person in different positions.
// Ground is y 56. Standing: head [32,11], neck [32,19], hip [32,35], foot [32,55]. Thigh 10 long, shin 10, upper arm 8, forearm 8.
// A joint line of the arm starts at the shoulder, 16% of the way from neck to hip. `sleeve` (0.42) is how far the shirt goes; 0.2 helps folded arms.
// A leg may have its own toes: [knee, foot, [dx,dy]]. Lying on the back with the head on the left: face 1, toes [0,-1].
//   figure({ head, neck, hip, arms: [[elbow, hand], [elbow, hand]], legs: [[knee, foot], ...], face: 1 | -1 | 0, toes: [dx,dy] })
// The first arm and leg are the far ones: drawn behind the body, in the darker tone. `mid` goes between the far limbs and the body, `front` on top.
const P = (...pts) => "M" + pts.map((p) => p.join(" ")).join(" L")
export const LOOKS = {
  a: { skin: "skin2", top: "red", legs: "navy", shoe: "yellow", hair: "black" },
  b: { skin: "skin3", top: "teal", legs: "purple", shoe: "orange", hair: "black", bun: true },
  c: { skin: "skin1", top: "yellow", legs: "blue", shoe: "red", hair: "brown" },
}
// The head in profile looking right, and from the front. Zero is the middle of the head, y down.
const SIDE = { face: "M-3.4 3.8 C-5.8 1.2 -5.4 -4.8 -0.6 -5.2 C3 -5.4 4.7 -3.2 4.5 -0.8 L5.9 1.2 L4.7 1.9 L4.5 3.6 Q3.6 5.6 1 5.2 Q-1.8 5 -3.4 3.8 Z",
  hair: "M4.5 -2.4 C5.2 -5.4 2.6 -7 -0.8 -6.8 C-6.6 -6.4 -7 -0.6 -5 3 Q-3.6 3.6 -2.5 2.7 Q-2.9 0.6 -1.7 -0.6 Q-0.2 -0.9 0.3 -2.7 Q2.6 -1.9 4.5 -2.4 Z", mouth: "M2.7 3.4 Q3.5 3.7 4.2 3.1" }
const FRONT = { face: "M-4.9 -1 C-5 -6.6 5 -6.6 4.9 -1 C5 3 2.8 5.5 0 5.5 C-2.8 5.5 -5 3 -4.9 -1 Z",
  hair: "M-5.2 0.4 C-6.4 -8.6 6.4 -8.8 5.2 0.4 Q4.2 -1.2 3.9 -2.7 Q0.6 -2 -1.4 -3.6 Q-2.6 -2.2 -4.1 -2 Q-4.4 -0.6 -5.2 0.4 Z", mouth: "M-1.5 2.9 Q0 4 1.5 2.8" }
const SHOE = "M-2.5 -2.5 L1 -2.9 Q2 -1.1 4.3 -0.8 Q6.2 -0.1 5.8 1.9 L-2.5 1.9 Q-3.3 0 -2.5 -2.5 Z"

export function figure({ head, neck, hip, arms = [], legs = [], face = 1, toes = [face || 1, 0], look = "a", mid = [], front = [], back = [], sleeve = 0.42, bend = 0 }) {
  const L = { ...LOOKS[look] }, lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], FAR = { shade: 1.6 }
  // a path from its own corner of the paper to here: u is where its x goes, v where its y goes
  const lay = (d, o, u, v) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${(o[0] + a * u[0] + b * v[0]).toFixed(1)} ${(o[1] + a * u[1] + b * v[1]).toFixed(1)}`)
  const unit = (a, b) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / n, (b[1] - a[1]) / n] }
  const mate = lerp(neck, hip, 0.2), shoulder = (e) => { if (face) return mate; const s = (e[0] - mate[0]) * u[0] + (e[1] - mate[1]) * u[1] < 0 ? -3.3 : 3.3; return [mate[0] + u[0] * s, mate[1] + u[1] * s] }
  const arm = ([e, h], far) => { const o = shoulder(e), s = lerp(o, e, Math.min(1, sleeve * 2))
    return [["t", L.skin, P(o, e, lerp(e, h, 1.1)), [4.4, 4.2, 4, 3.9, 3.4, 3.1, 4.5], far ? FAR : undefined], ["t", L.top, P(o, s), [4.8, 5.9], { line: 0.85, ...(far ? FAR : {}) }]] }
  const leg = ([kn, f, t = toes], far) => { const d = unit([0, 0], t), cuff = lerp(kn, f, 0.74), side = d[0] * (f[1] - kn[1]) - d[1] * (f[0] - kn[0]) < 0 ? -1 : 1 // the sole lies on the side away from the knee
    return [["t", L.skin, P(cuff, f), 3.2, { shade: 0.5 }], ["p", L.shoe, lay(SHOE, f, d, [-d[1] * side, d[0] * side]), { shade: 0.6 }], ["t", L.legs, P(hip, kn, cuff), [7.6, 7, 5.9, 5.5, 4.5], far ? FAR : undefined]] }
  const down = unit(head, neck), u = [down[1] * (face || 1), -down[0] * (face || 1)], on = (x, y) => [head[0] + u[0] * x + down[0] * y, head[1] + u[1] * x + down[1] * y], H = face ? SIDE : FRONT
  const waist = lerp(neck, hip, 0.55), belly = [waist[0] - u[0] * bend, waist[1] - u[1] * bend]
  return [
    ...back, ...(arms.length > 1 ? arm(arms[0], true) : []), ...(legs.length > 1 ? leg(legs[0], true) : []), ...mid,
    ["t", L.skin, P(head, mate), 4.2, { line: 0.7 }], ...(legs.length ? leg(legs.at(-1)) : []),
    ["t", L.top, P(lerp(neck, hip, 0.22), belly, lerp(neck, hip, 1.05)), face ? [7, 9.2, 8.8, 7.9, 8.4] : [10.4, 11.4, 9.8, 8.6, 9.2]],
    ...(L.bun ? [["p", L.hair, `O${on(face ? -4.6 : 0, face ? -6 : -7.4).map((v) => v.toFixed(1)).join(" ")} 2.5`, { shade: 0.5 }]] : []),
    ["p", L.skin, lay(H.face, head, u, down), { shade: 0.6 }],
    ["p", L.hair, lay(H.hair, head, u, down), { shade: 0.4, line: 0.8 }], ["s", lay(H.mouth, head, u, down), 0.55],
    ...(face ? [[2.8, 0]] : [[-2, 0.2], [2, 0.2]]).map(([x, y]) => ["d", ...on(x, y), 0.75]),
    ...(arms.length ? arm(arms.at(-1)) : []), ...front,
  ]
}
export const ground = (x = 32, rx = 20, y = 59) => ["ground", x, y, rx]

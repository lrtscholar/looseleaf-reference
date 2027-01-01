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
export function figure({ head, neck, hip, arms = [], legs = [], face = 1, toes = [face || 1, 0], look = "a", mid = [], front = [], back = [], sleeve = 0.42 }) {
  const L = { ...LOOKS[look] }, lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const arm = ([e, h], far) => [["t", L.skin, P(neck2, e, h), 4.3, far ? FAR : undefined], ["t", L.top, P(neck2, lerp(neck2, e, sleeve * 2)), 5.6, far ? FAR : undefined], ["p", L.skin, `O${h[0]} ${h[1]} 2.7`, { shade: 0.5 }]]
  const leg = ([kn, f, t = toes], far) => { const ank = lerp(kn, f, 0.9), n = Math.hypot(...t) || 1, d = [t[0] / n, t[1] / n]
    return [["t", L.legs, P(hip, kn, ank), [6.6, 4.8], far ? FAR : undefined], ["t", L.shoe, P([f[0] - d[0] * 1, f[1] - d[1]], [f[0] + d[0] * 3.6, f[1] + d[1] * 3.6]), 4.4, { shade: 0.6 }]] }
  const neck2 = lerp(neck, hip, 0.16), FAR = { shade: 1.6 }
  const hx = head[0], hy = head[1], up = Math.atan2(head[1] - neck[1], head[0] - neck[0]), deg = (up * 180) / Math.PI
  const hairArc = `E${hx} ${hy} 5.9 5.9 ${deg - (face ? 95 * face : 66)} ${deg + (face ? 62 * face : 66)} Z`
  const at = (along, side) => [hx + Math.cos(up) * along - Math.sin(up) * side, hy + Math.sin(up) * along + Math.cos(up) * side]
  const eyes = face ? [at(-0.2, 2.7 * face)] : [at(-0.6, 2.1), at(-0.6, -2.1)]
  return [
    ...back, ...(arms.length > 1 ? arm(arms[0], true) : []), ...(legs.length > 1 ? leg(legs[0], true) : []), ...mid,
    ["t", L.skin, P(head, neck2), 4], ...(legs.length ? leg(legs.at(-1)) : []), ["t", L.top, P(neck2, hip), [9.4, 8.2]],
    ...(L.bun ? [["p", L.hair, `O${at(5.2, -4 * (face || 1)).map((v) => v.toFixed(1)).join(" ")} 2.6`, { shade: 0.5 }]] : []),
    ["p", L.skin, `O${hx} ${hy} 5.8`, { shade: 0.6 }], ["p", L.hair, hairArc, { shade: 0.4, line: 0.8 }], ...eyes.map(([x, y]) => ["d", x, y, 0.85]),
    ...(arms.length ? arm(arms.at(-1)) : []), ...front,
  ]
}
export const ground = (x = 32, rx = 20, y = 59) => ["ground", x, y, rx]

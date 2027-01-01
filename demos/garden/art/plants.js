// What grows here, and the things people write down with. Drawn with `npm run art`.
const f = (n) => Math.round(n * 10) / 10
const at = (x, y, pts) => "M" + pts.map((p) => (typeof p === "string" ? p : `${f(x + p[0])} ${f(y + p[1])}`)).join(" ")
const leaf = (x, y, dx, dy, w) => { // a leaf from its foot to its tip
  const l = Math.hypot(dx, dy), nx = (-dy / l) * w, ny = (dx / l) * w
  return `M${f(x)} ${f(y)} Q${f(x + dx * 0.35 + nx)} ${f(y + dy * 0.35 + ny)} ${f(x + dx)} ${f(y + dy)} Q${f(x + dx * 0.45 - nx)} ${f(y + dy * 0.45 - ny)} ${f(x)} ${f(y)} Z`
}
const clump = (x, y, s) => [[-6, -6, 3], [6, -6.4, 3], [-8.4, -1.6, 3], [8.4, -2, 3], [0, -9, 3.4]].map(([dx, dy, w]) => ["p", dx ? "green" : "moss", leaf(x, y, dx * s, dy * s, w * s), { shade: 0.8, line: 0.9 }])
const flower = (x, y, r) => [["p", "white", `O${x} ${y} ${r}`, { shade: 0.2, line: 0.9 }], ["f", "yellow", `O${x} ${y} ${f(r * 0.45)}`]]

export const plants = {
  "grow-peas": { weight: 0.72, tags: ["topic", "peas", "plant", "bed"], parts: [
    ...[6, 18, 30, 42, 54].flatMap((x, i) => [["t", "tan", `M${x} 60 L${f(x + [3, -2, 2, -3, 1][i])} ${[16, 20, 15, 19, 17][i]}`, 2]]),
    ["t", "tan", "M4 27 L60 25.6", 1.8],
    ...[6, 18, 30, 42, 54].flatMap((x, i) => [
      ["c", "moss", `M${x} 60 Q${x + 4} 50 ${x} 42 Q${x - 3} 34 ${x + 3} 26`, 1.3],
      ["p", "green", leaf(x, 52, -7, -4, 3.6), { shade: 0.7, line: 0.8 }], ["p", "moss", leaf(x + 1, 47, 8, -4, 3.8), { shade: 0.7, line: 0.8 }],
      ["p", "green", leaf(x, 40, -7, -5, 3.6), { shade: 0.7, line: 0.8 }], ["p", "green", leaf(x + 1, 35, 7, -5, 3.5), { shade: 0.7, line: 0.8 }]]),
    ...flower(12, 31, 3), ...flower(37, 45, 3), ...flower(49, 32, 2.8),
    ["p", "green", "M24 38 Q28 42 27 50 Q22 46 24 38 Z", { shade: 0.5, line: 0.9 }],
  ] },
  "grow-rhubarb": { weight: 1, tags: ["topic", "rhubarb", "plant", "bed"], parts: [17.6, 46.2].flatMap((x, k) => [
    ...[[-10, -19], [10, -20], [-4, -27], [5, -28], [0, -18]].map(([dx, dy]) => ["t", "red", `M${f(x + dx * 0.15)} 60 Q${f(x + dx * 0.4)} ${f(60 + dy * 0.5)} ${f(x + dx)} ${60 + dy}`, [3.6, 2.4], { shade: 0.5 }]),
    ...[[-10, -20, -1], [10, -21, 1], [-5, -30, -0.4], [6, -31, 0.5], [0, -19, 0.1]].map(([dx, dy, s], i) => ["p", i % 2 ? "moss" : "green", at(x + dx, 60 + dy, [[-1, 2], "Q", [-9 + s, 2], [-7, -4], "Q", [-9, -8], [-3.6, -9.6], "Q", [-1 + s * 2, -14], [2.6, -9.8], "Q", [8, -9.6], [7, -4.4], "Q", [9 + s, 1.6], [-1, 2], "Z"]), { shade: 0.9 }]),
    ["c", "pink", `M${x} ${41} L${x + 0.4} ${34 + k}`, 1.3], ["c", "pink", `M${x - 9} ${39} L${x - 8} 33`, 1.2], ["c", "pink", `M${x + 9} 38 L${x + 8} 32`, 1.2],
  ]) },
  "grow-leeks": { weight: 1, tags: ["topic", "leeks", "plant", "bed"], parts: [9.4, 20.6, 32, 43.4, 54.4].flatMap((x, i) => { const h = [0, 2, -1, 1, -1][i]; return [
    ["p", "teal", leaf(x - 0.5, 46 + h, -8, -14, 2.6), { shade: 0.6, line: 0.9 }], ["p", "teal", leaf(x + 0.5, 46 + h, 8, -15, 2.6), { shade: 0.6, line: 0.9 }],
    ["p", "green", leaf(x - 0.5, 47 + h, -4.4, -25, 2.8), { shade: 0.7, line: 0.9 }], ["p", "green", leaf(x + 0.8, 47 + h, 4, -27, 2.8), { shade: 0.7, line: 0.9 }],
    ["p", "white", `M${x - 2.6} ${45 + h} L${x + 2.7} ${44.8 + h} L${x + 2.5} 60.2 L${x - 2.8} 60 Z`, { shade: 0.4, line: 0.9 }], ["c", "green", `M${x + 0.2} ${46 + h} L${x} ${52 + h}`, 1.2],
  ] }) },
  "grow-onions": { weight: 1, tags: ["topic", "onions", "plant", "bed"], parts: [8, 20, 32, 44, 56].flatMap((x, i) => [
    ["t", "green", `M${x} 51 Q${x - 2} 40 ${x - 5} ${31 + (i % 2) * 3}`, [3, 1.4], { shade: 0.6 }], ["t", "moss", `M${x} 51 Q${x + 1} 38 ${x + 1} ${26 + (i % 3) * 2}`, [3, 1.4], { shade: 0.6 }], ["t", "green", `M${x} 51 Q${x + 3} 42 ${x + 7} ${36 - (i % 2) * 2}`, [3, 1.4], { shade: 0.6 }],
    ["p", i % 2 ? "purple" : "orange", `M${x - 1} 48.6 Q${x - 6.4} 52 ${x - 4.6} 58 Q${x} 62 ${x + 4.8} 58 Q${x + 6} 52 ${x + 1.2} 48.6 Z`, { shade: 0.7 }], ["g", `M${x - 2.8} 53 Q${x - 3.2} 55 ${x - 2.4} 56.6`, 1.2],
  ]) },
  "grow-potatoes": { weight: 1, tags: ["topic", "potatoes", "plant", "bed"], parts: [
    ["p", "brown", "M1 60 Q8 42 17 44.4 Q28 42 33 60 Z", { shade: 0.7 }], ["p", "brown", "M31 60.2 Q37 43 47 43.6 Q57 42 63 60 Z", { shade: 0.7 }],
    ["s", "M8 55 L13 51.6", 1], ["s", "M24 53 L27 57", 1], ["s", "M40 54 L43 51", 1], ["s", "M54 52 L57 56.6", 1],
    ...[[12, 46], [23, 45.6], [42, 45.6], [53, 45]].flatMap(([x, y], i) => [[-6.6, -4], [6.6, -5], [-1 + (i % 2) * 2, -10]].map(([dx, dy], k) => ["p", k === 2 ? "moss" : "green", leaf(x, y + 2, dx, dy, 3.2), { shade: 0.7, line: 0.9 }])),
  ] },
  "grow-strawberries": { weight: 1, tags: ["topic", "strawberries", "plant", "bed"], parts: [
    ["p", "yellow", "M2 60.4 L5 55.6 L16 57 L27 55.4 L38 57 L50 55.6 L60 56.4 L62.4 60.4 Z", { shade: 0.5, line: 0.8 }],
    ...[[12, 57], [32, 58], [52, 57]].flatMap(([x, y], i) => [...clump(x, y, 1.15), ["s", `M${x} ${y - 4} Q${x - 3} ${y - 9} ${x - 4 + i * 2} ${y - 13}`, 1.1], ...flower(x - 4 + i * 2, y - 15 - (i % 2), 3), ...(i === 1 ? [["p", "red", "M40 52 Q46 50 45 55.6 Q43.4 60.4 41.6 60 Q38 57 40 52 Z", { shade: 0.5, line: 0.9 }]] : [["s", `M${x + 2} ${y - 4} L${x + 7} ${y - 10}`, 1.1], ...flower(x + 7, y - 11, 2.6)])]),
  ] },
  compost: { weight: 1, tags: ["topic", "compost", "heap", "bin"], parts: [
    ["ground", 32, 59, 28],
    ["p", "brown", "M9 32 Q15 17 26 17.6 Q33 10 42 17 Q52 18 56 32 L56 44 L9 44 Z", { shade: 0.9 }],
    ["p", "moss", leaf(20, 24, -9, -4, 3.4), { shade: 0.6, line: 0.9 }], ["p", "orange", "M29 20 Q34 15 39 20.6 Q34 24.4 29 20 Z", { shade: 0.4, line: 0.9 }], ["p", "green", leaf(45, 25, 8, -6, 3.4), { shade: 0.6, line: 0.9 }],
    ...[[33, 1], [42.4, -0.8], [51.6, 0.7]].map(([y, d]) => ["p", "tan", `M6 ${y} L58 ${f(y - d * 0.6)} L58.4 ${f(y + 6)} L6.2 ${f(y + 6.6)} Z`, { shade: 0.6 }]),
    ["p", "brown", "M4.4 27 L10.4 26.8 L10.2 60 L4.6 60.2 Z", { shade: 0.5 }], ["p", "brown", "M54 26.6 L60 26.4 L59.8 60 L54.2 60.3 Z", { shade: 0.5 }],
    ["d", 7.4, 37, 1], ["d", 57, 36, 1], ["d", 7.4, 55, 1], ["d", 57, 54.6, 1],
  ] },
  can: { weight: 1.05, tags: ["topic", "water", "watering can"], parts: [
    ["t", "teal", "M26 46 Q16 40 11 23", [5, 3.2]], ["p", "teal", "M5.4 24 L15 18.4 L17 22.4 L7.6 28 Z"],
    ["t", "navy", "M50 24 Q64 30 50 48", 3.6, { shade: 0.5 }], ["t", "navy", "M29 24 Q38 6 48 24", 3.4, { shade: 0.5 }],
    ["p", "teal", "M25 24 L51.6 23.6 L54 55.4 Q39 59 23.4 56 Z"], ["p", "yellow", "M24.6 36 L52.6 35.6 L53 41 L24.3 41.6 Z", { shade: 0.4, line: 0.8 }], ["g", "M30 28 L29.6 33", 1.8],
  ] },
  trug: { weight: 1.05, tags: ["topic", "harvest", "picked", "basket"], parts: [
    ["p", "green", leaf(20, 34, -7, -17, 4)], ["p", "green", leaf(24, 34, 2, -20, 4)], ["p", "orange", "M15 33 Q21 26 28 33 L26 42 L17 42 Z"],
    ["p", "red", "O39 30.4 8", { shade: 0.6 }], ["p", "moss", "O50 33 6.2"],
    ["t", "brown", "M12 37 Q32 -14 53 37", 3.8], ["p", "tan", "M5 34.6 L59.4 34 Q57 54 47 56.6 L17 57 Q7 53 5 34.6 Z"], ["s", "M8 43 L56.6 42.4", 1.2], ["s", "M12 50 L53 49.6", 1.2], ["g", "M36 26.6 Q34 28.6 34.4 31", 1.6],
  ] },
  "seed-packet": { weight: 1.05, tags: ["topic", "sow", "sowed", "seeds"], parts: [
    ["p", "cream", "M14 9 L47.6 7.6 L50 53.4 L15.6 55 Z"], ["p", "red", "M14 9 L47.6 7.6 L48 16.6 L14.4 18 Z", { shade: 0.5 }],
    ["p", "orange", "M26 32 Q32 27.6 38 31.6 L33 49 Z", { shade: 0.6 }], ["p", "green", leaf(32, 31, -7, -9, 3)], ["p", "green", leaf(32, 31, 6, -9.6, 3)],
    ["p", "brown", "O53 57 2.8", { line: 0.8 }], ["p", "brown", "O45 60 2.6", { line: 0.8 }], ["p", "brown", "O58 48.4 2.4", { line: 0.8 }],
  ] },
}

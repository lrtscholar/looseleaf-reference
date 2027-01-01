const $ = (s, el = document) => el.querySelector(s)
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n }
const pounds = (pence) => "£" + (pence / 100).toFixed(2)

/* ---- the day. The page shows Saturday as it stands at 14:50; ?now=18:10 moves the clock ---- */
const DAY = [
  ["11:00", "12:00", "Tables out, bunting up", "Start at the postbox and work down", "Setting up", "sky"],
  ["12:00", "13:30", "The long lunch", "Everyone sits. Bring your own chair", "Food", "tomato"],
  ["13:30", "14:30", "Egg and spoon race", "Under-tens first, then the over-sixties", "Games", "grass"],
  ["14:30", "15:30", "The Garage Door Band", "Outside number 22. Requests in the hat", "Music", "grape"],
  ["15:30", "16:30", "Cake judging", "The cake stall, number 9", "Food", "tomato"],
  ["17:00", "18:00", "Tug of war, odds against evens", "Odd numbers won last year", "Games", "grass"],
  ["18:30", "20:30", "Dancing until the lamps come on", "Number 14 has the speakers", "Music", "grape"],
  ["20:30", "21:00", "Everybody carries one thing in", "Then the cars can come home", "Clearing up", "sky"],
]
const now = /^\d\d:\d\d$/.test(new URLSearchParams(location.search).get("now")) ? new URLSearchParams(location.search).get("now") : "14:50"
$("#clock").textContent = now
for (const [from, to, what, where, kind, flag] of DAY) {
  const state = to <= now ? "over" : from <= now ? "now" : ""
  const li = el("li", { className: state })
  if (state === "now") li.setAttribute("aria-current", "time")
  const b = el("b", {}, what)
  const words = el("div", { className: "words" }, b, el("small", {}, where))
  if (state === "over") b.append(el("span", { className: "sr" }, " (over)"))
  if (state === "now") b.after(el("span", {}, ", ", el("span", { className: "today" }, "now")), el("img", { src: "../../kit/art/doodles/music-note.svg", alt: "", className: "live" }))
  const k = el("span", { className: "kind" }, kind); k.style.setProperty("--flag", `var(--ll-${flag})`)
  li.append(el("time", {}, `${from} to ${to}`), words, k)
  $("#programme").append(li)
}

/* ---- who brings what ---- */
const KEEP = "juniper-row"
const START = [["Potato salad, a big one", "Priya, no. 14", 1], ["Lemonade, ten litres", "The Okafors, no. 3", 1], ["Sausage rolls", "Dev, no. 27", 1], ["Paper plates and cups", "Marge, no. 9", 1], ["Flatbreads and dips", "Leila, no. 18", 0], ["Strawberries", "Tom and Ines, no. 31", 0], ["A very large trifle", "Mr Bell, no. 6", 0]]
let items = START.map(([what, who, done], i) => ({ id: "s" + i, what, who, done: !!done }))
try { items = JSON.parse(localStorage.getItem(KEEP)) ?? items } catch {}
const keep = () => { try { localStorage.setItem(KEEP, JSON.stringify(items)) } catch {} }
const COLORS = ["tomato", "lemon", "sky", "grass", "bubblegum"]
const doneCount = () => items.filter((i) => i.done).length

let was = doneCount()
function count() {
  const n = doneCount(), all = items.length
  LL.tally($("#count .strokes"), n)
  $("#count .words").textContent = `${n} of ${all} here`
  if (n !== was) LL.replay($("#count .words"), "soak")
  was = n
}

/** A rope with room for one flag for each thing on the list. Only a flag that is new swings in. */
const hung = new Set(items.filter((i) => i.done).map((i) => i.id))
function bunting(fresh) {
  const W = 1000, n = items.length, size = Math.min(92, (W - 40) / n * .82)
  const y = (x) => 10 + 34 * (1 - ((x - W / 2) / (W / 2)) ** 2)
  let order = 0
  const flags = items.map((it, i) => {
    const x = 20 + (W - 40) * (i + .5) / n, top = y(x) - size * .13, turn = (W / 2 - x) / W * -8
    const place = `translate(${(x - size / 2).toFixed(1)} ${top.toFixed(1)}) rotate(${(-turn).toFixed(1)} ${size / 2} 0)`
    return hung.has(it.id)
      ? `<g transform="${place}"><g class="${fresh.includes(it.id) ? "hang" : ""}"><image href="art/flag-${COLORS[i % 5]}.svg" width="${size}" height="${size}"/></g></g>`
      : `<path class="ghost" transform="${place}" d="M${size * .15} ${size * .13}L${size * .85} ${size * .12}L${size * .51} ${size * .88}Z"/>`
  })
  $("#bunting").innerHTML = `<svg viewBox="0 0 ${W} 132">${flags.join("")}<path d="M-6 9Q240 46 ${W / 2} 44.5T${W + 6} 10" fill="none" stroke="var(--ll-ink)" stroke-width="3.2" stroke-linecap="round"/></svg>`
}

function row(it) {
  const li = el("li", { className: it.mine ? "mine" : "" }); li.dataset.id = it.id
  const box = el("input", { type: "checkbox", checked: it.done })
  box.addEventListener("change", () => {
    it.done = box.checked
    it.done ? hung.add(it.id) : hung.delete(it.id)
    keep(); count(); bunting(it.done ? [it.id] : []); full(true)
  })
  li.append(el("label", { className: "check todo" }, box, el("i"), el("span", {}, it.what)), el("span", { className: "by" }, it.mine ? it.who + ", you" : it.who))
  if (it.mine) {
    const x = el("button", { type: "button", className: "x" }, el("img", { src: "../../kit/art/icons/trash.svg", width: 22, height: 22, alt: "" }))
    x.setAttribute("aria-label", `Take ${it.what} off the list`)
    x.addEventListener("click", () => remove(it, li))
    li.append(x)
  }
  return li
}
function full(fresh) {
  const yes = items.length > 0 && doneCount() === items.length, s = $("#full")
  s.style.setProperty("--wait", fresh ? ".75s" : "0s")
  if (yes && s.hidden) { s.hidden = false; LL.replay(s, "pop") } else if (!yes) s.hidden = true
}
let undoTimer
function remove(it, li) {
  const at = items.indexOf(it)
  if (at < 0) return
  items.splice(at, 1); hung.delete(it.id); keep(); count(); bunting([]); full(true)
  const gone = () => li.remove()
  LL.leave(li, gone)
  const back = el("button", { type: "button", className: "link" }, "Put it back")
  back.addEventListener("click", () => {
    gone(); items.splice(at, 0, it); if (it.done) hung.add(it.id)
    const r = row(it); $("#items").insertBefore(r, $("#items").children[at] ?? null)
    keep(); count(); bunting([]); full(false); $("#undo").replaceChildren(); $("input", r).focus()
  })
  $("#undo").replaceChildren(el("span", {}, `${it.what} is off the list.`), back)
  back.focus({ preventScroll: true })
  clearTimeout(undoTimer); undoTimer = setTimeout(() => { if (document.activeElement !== back) $("#undo").replaceChildren() }, 10000)
}
$("#items").append(...items.map(row)); count(); bunting([]); full(false)

/** Red pencil on one field, or takes it off. */
function mark(id, msg) {
  const input = $("#" + id), e = $(`#${id}-e`)
  input.closest(".field").classList.toggle("bad", !!msg)
  e.hidden = !msg; e.textContent = msg || ""
  if (msg) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", e.id) } else { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby") }
  return !msg
}
for (const id of ["what", "who", "name", "mail"]) $("#" + id).addEventListener("input", () => mark(id, ""))

$("#add").addEventListener("submit", (ev) => {
  ev.preventDefault()
  const what = $("#what").value.trim(), who = $("#who").value.trim()
  const b = mark("who", who ? "" : "Who shall we thank?"), a = mark("what", what ? "" : "What is it? One dish is plenty.")
  if (!a) return $("#what").focus()
  if (!b) return $("#who").focus()
  const it = { id: "m" + Date.now(), what, who, done: false, mine: true }
  items.push(it); keep(); count(); bunting([]); full(false)
  const r = row(it); r.classList.add("toss"); $("#items").append(r)
  $("#what").value = ""
  r.scrollIntoView({ block: "nearest" }); $("#what").focus({ preventScroll: true })
})

/* ---- cake, in pence ---- */
const CAKES = [["Slice of Victoria sponge", 250], ["Cheese scone", 180], ["Flapjack", 120], ["Cup of tea", 80], ["Whole lemon drizzle", 900, 1200]]
const plate = CAKES.map(() => 0)
CAKES.forEach(([name, price, old], i) => {
  const out = el("output", {}, "0")
  const btn = (icon, say, by) => { const b = el("button", { type: "button", className: "x" }, el("img", { src: `../../kit/art/icons/${icon}.svg`, width: 20, height: 20, alt: "" })); b.setAttribute("aria-label", say); b.addEventListener("click", () => change(by)); return b }
  const less = btn("minus", `One ${name} fewer`, -1), more = btn("plus", `One ${name} more`, 1)
  less.disabled = true
  function change(by) {
    plate[i] = Math.min(9, Math.max(0, plate[i] + by))
    out.textContent = plate[i]; if (!plate[i]) more.focus(); less.disabled = !plate[i]; more.disabled = plate[i] === 9
    const t = $("#total"); t.replaceChildren(el("span", { className: "soak", style: "display:inline-block" }, pounds(plate.reduce((s, q, k) => s + q * CAKES[k][1], 0))))
  }
  const p = el("span", { className: "p" })
  if (old) p.append(el("s", {}, el("span", { className: "sr" }, "was "), pounds(old)), " ")
  p.append(pounds(price))
  $("#prices").append(el("li", {}, el("span", {}, name), el("span", { className: "step" }, less, out, more), p))
})

/* ---- lend a hand ---- */
const JOBS = [["Chairs and tables out", "10:00", 0, "over"], ["Pour the tea", "15:30", 2], ["Hold the tug of war rope", "16:45", 0, "full"], ["Take the bunting down", "20:30", 4]]
JOBS.forEach(([name, at, left, why], i) => {
  const r = el("input", { type: "radio", name: "job", value: i, disabled: !left })
  r.addEventListener("change", () => job(""))
  $("#jobs").append(el("label", { className: "check job" }, r, el("i"), el("span", {}, `${name}, ${at}`), el("em", {}, left ? `${left} more needed` : why)))
})
function job(msg) { $("#jobs").classList.toggle("bad", !!msg); $("#job-e").hidden = !msg; $("#job-e").textContent = msg; return !msg }
$("#volunteer").addEventListener("submit", (ev) => {
  ev.preventDefault()
  const send = $("#send"), f = ev.target
  if (send.hasAttribute("aria-busy")) return
  const mail = $("#mail").value.trim(), name = $("#name").value.trim(), pick = $("input[name=job]:checked", f)
  const ok = [job(pick ? "" : "Pick an hour, so we know when to look for you."), mark("name", name ? "" : "We need a name to shout."), mark("mail", /^\S+@\S+\.\S+$/.test(mail) ? "" : mail ? "An address needs an @ and a dot, like ada@row.example." : "Where shall we send the reminder?")]
  const first = ok.indexOf(false)
  if (first >= 0) return [$("input[name=job]:not(:disabled)", f), $("#name"), $("#mail")][first].focus()
  LL.busy(send, "Writing you down"); $("#sending").textContent = "Writing you down"
  for (const n of f.querySelectorAll("fieldset, .field")) n.inert = true
  setTimeout(() => {
    const [what, at] = JOBS[pick.value]
    const h = el("h2", { id: "help-h", tabIndex: -1 }, `See you at ${at}, ${name.split(/\s+/)[0]}`)
    const ticket = el("div", { className: "thanks" },
      el("div", { className: "toss" }, el("div", { className: "paper ticket" }, el("div", {}, el("h3", {}, what), el("p", {}, `Saturday 12 June, ${at}`), el("p", {}, "Meet by the postbox")), el("div", {}, el("img", { src: "../../kit/art/stubby/celebrate.svg", width: 84, alt: "" })))),
      el("span", { className: "stamp pop", style: "--stamp:var(--ll-green);--wait:.55s" }, "Helper"))
    $("#helpbody").replaceChildren(h, el("p", {}, `A reminder will go to ${mail} the day before.`), ticket)
    h.focus({ preventScroll: true }); $("#help").scrollIntoView({ block: "start" })
  }, 1400)
})


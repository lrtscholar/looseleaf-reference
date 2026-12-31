import * as React from "react"

const read = () => {
  const [path, query] = (location.hash.slice(1) || "/").split("?")
  return { path, params: new URLSearchParams(query) }
}
export function useRoute() {
  const [route, set] = React.useState(read)
  React.useEffect(() => {
    const on = () => { set(read()); window.scrollTo(0, 0) }
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return route
}
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export type Load = "loading" | "error" | "ready" | "empty"
const loaded = new Set<string>()
/** Stands in for a fetch. `?state=loading|error|empty` in the address shows that state; Try again then loads normally. */
export function useLoad(key: string, want: string | null): [Load, () => void] {
  const [again, setAgain] = React.useState(0)
  const forced = again === 0 ? want : null
  const [state, setState] = React.useState<Load>(forced !== "empty" && !want && loaded.has(key) ? "ready" : "loading")
  React.useEffect(() => {
    if (forced === "loading" || (loaded.has(key) && !want)) return
    setState("loading")
    const t = setTimeout(() => {
      if (!forced) loaded.add(key)
      setState(forced === "error" || forced === "empty" ? forced : "ready")
    }, 700)
    return () => clearTimeout(t)
  }, [key, forced, want, again])
  return [state, () => setAgain((n) => n + 1)]
}

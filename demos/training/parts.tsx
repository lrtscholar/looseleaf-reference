import * as React from "react"
import { Reveal } from "@/components/ui/reveal"

const seen = new Set<string>()
/** Cards drop in the first time a page is opened, and simply lie there after that. */
export function Arrive({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  const [first] = React.useState(() => !seen.has(id))
  React.useEffect(() => { const t = setTimeout(() => seen.add(id), 600); return () => clearTimeout(t) }, [id])
  return first ? <Reveal effect="drop" stagger={0.07} threshold={0.05} className={className}>{children}</Reveal> : <div className={className}>{children}</div>
}

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`

/** Seconds left until `end`. */
export function useLeft(end?: number) {
  const [now, setNow] = React.useState(() => Date.now())
  React.useEffect(() => {
    if (!end) return
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(t)
  }, [end])
  return end ? Math.max(0, Math.ceil((end - now) / 1000)) : 0
}

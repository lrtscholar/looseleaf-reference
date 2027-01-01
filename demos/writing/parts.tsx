import * as React from "react"
import { AppBar } from "@/components/extras/app-bar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Reveal } from "@/components/ui/reveal"
import { Underline } from "@/components/ui/underline"
import { PEOPLE, SUBJECTS, type Person, type Subject } from "./data"

const read = () => { const [path, q] = (location.hash.slice(1) || "/").split("?"); return { path, params: new URLSearchParams(q) } }
export function useRoute() {
  const [route, set] = React.useState(read)
  React.useEffect(() => {
    let last = read().path
    const on = () => { const r = read(); set(r); if (r.path !== last) scrollTo(0, 0); last = r.path }
    addEventListener("hashchange", on)
    return () => removeEventListener("hashchange", on)
  }, [])
  return route
}
/** Change the search part of the address without adding a step to Back. */
export function setParam(key: string, value: string) {
  const { path, params } = read()
  if (value) params.set(key, value); else params.delete(key)
  history.replaceState(null, "", `#${path}${params.size ? `?${params}` : ""}`)
  dispatchEvent(new HashChangeEvent("hashchange"))
}

/** On a phone a bar of paper, from `md` a script heading on the desk. */
export function Heading({ word, rest, sub, action, phoneAction }: { word: string; rest?: string; sub: React.ReactNode; action?: React.ReactNode; phoneAction?: React.ReactNode }) {
  const title = <>{rest ? `${rest} ` : null}<Underline animate>{word}</Underline></>
  return (
    <>
      <AppBar className="md:hidden" title={title} subtitle={sub} actions={phoneAction} />
      <header className="hidden items-end gap-4 md:flex">
        <div className="me-auto"><h1 className="font-script text-5xl font-bold">{title}</h1><p className="mt-3 text-ink-soft">{sub}</p></div>
        {action}
      </header>
    </>
  )
}

const seen = new Set<string>()
/** Cards drop in on the first visit and simply lie there afterwards. */
export function Arrive({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  const [first] = React.useState(() => !seen.has(id))
  React.useEffect(() => { const t = setTimeout(() => seen.add(id), 600); return () => clearTimeout(t) }, [id])
  return first ? <Reveal effect="drop" stagger={0.07} className={className}>{children}</Reveal> : <div className={className}>{children}</div>
}

export function SubjectDot({ name, className = "" }: { name: Subject; className?: string }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${className}`}><Icon name="dot" size={22} className="-mx-1.5" style={{ color: `var(--ll-${SUBJECTS[name]})` }} />{name}</span>
}

export function Face({ who }: { who: Person }) {
  return <Avatar size="sm" aria-hidden><AvatarFallback tone={PEOPLE[who].tone}>{PEOPLE[who].initials}</AvatarFallback></Avatar>
}

export function IconButton({ label, icon, ...props }: { label: string; icon: string } & React.ComponentProps<typeof Button>) {
  return <Button variant="ghost" size="icon" className="size-11" aria-label={label} {...props}><Icon name={icon} /></Button>
}

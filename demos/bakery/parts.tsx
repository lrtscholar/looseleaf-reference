import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Icon } from "@/components/ui/icon"
import { Reveal } from "@/components/ui/reveal"
import { Underline } from "@/components/ui/underline"
import { AppBar } from "@/components/extras/app-bar"
import { CHANNEL, type Channel, type Status } from "./data"

/** On a phone a bar of paper, from `md` a script heading on the desk. */
export function Heading({ word, rest, sub, action, back }: { word: string; rest?: string; sub: React.ReactNode; action?: React.ReactNode; back?: string }) {
  const title = <>{rest ? `${rest} ` : null}<Underline key={word} animate>{word}</Underline></>
  return (
    <>
      <AppBar className="md:hidden" title={title} subtitle={sub}
        leading={back ? <Button asChild variant="ghost" size="icon" className="size-11"><a href={back} aria-label="Back to orders"><Icon name="chevron-left" /></a></Button> : undefined} />
      <header className="hidden items-end gap-4 md:flex">
        <div className="me-auto">
          {back ? <a href={back} className="mb-1 inline-flex items-center gap-1 text-ink-you underline-offset-4 outline-none hover:underline focus-visible:ll-swipe"><Icon name="chevron-left" />Orders</a> : null}
          <h1 className="font-script text-5xl font-bold">{title}</h1>
          <p className="mt-2 text-ink-soft">{sub}</p>
        </div>
        {action}
      </header>
    </>
  )
}

const seen = new Set<string>()
/** Cards drop in the first time a page is opened, and simply lie there after that. */
export function Arrive({ id, className, children }: { id: string; className?: string; children: React.ReactNode }) {
  const [first] = React.useState(() => !seen.has(id))
  React.useEffect(() => { const t = setTimeout(() => seen.add(id), 600); return () => clearTimeout(t) }, [id])
  return first ? <Reveal effect="drop" stagger={0.07} className={className}>{children}</Reveal> : <div className={className}>{children}</div>
}

export function StatusBadge({ status }: { status: Status }) {
  if (status === "Collected") return <span className="inline-flex items-center gap-1 text-ink-soft"><Icon name="check" className="text-green" />Collected</span>
  if (status === "Cancelled") return <Badge variant="destructive">Cancelled</Badge>
  if (status === "Ready") return <Badge tone="grass">Ready</Badge>
  if (status === "Baking") return <Badge tone="tangerine">Baking</Badge>
  return <Badge variant="outline">New</Badge>
}

export function ChannelDot({ channel }: { channel: Channel }) {
  return <span className="inline-flex items-center gap-2 align-middle"><Icon name="dot" size={22} className="-mx-1.5" style={{ color: `var(--ll-${CHANNEL[channel]})` }} />{channel}</span>
}

export function Failed({ what, onRetry }: { what: string; onRetry: () => void }) {
  return (
    <Card role="alert"><Empty className="border mx-4 sm:mx-6">
      <EmptyHeader>
        <EmptyMedia pose="oops" size={120} />
        <EmptyTitle><h2>{what} did not load</h2></EmptyTitle>
        <EmptyDescription>The till is not answering. Nothing is lost; it may only need a moment.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button className="min-h-11 w-fit" onClick={onRetry}><Icon name="rotate-cw" />Try again</Button></EmptyContent>
    </Empty></Card>
  )
}

export function Nothing({ pose, title, children, action }: { pose: "sleep" | "search" | "celebrate" | "shrug"; title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Empty className="border">
      <EmptyHeader><EmptyMedia pose={pose} size={120} /><EmptyTitle><h2>{title}</h2></EmptyTitle><EmptyDescription>{children}</EmptyDescription></EmptyHeader>
      {action ? <EmptyContent>{action}</EmptyContent> : null}
    </Empty>
  )
}

import * as React from "react"
import { DayStrip } from "@/components/extras/day-strip"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Circled } from "@/components/ui/circled"
import { Icon } from "@/components/ui/icon"
import { StickyNote, StickyNoteContent, StickyNoteFooter, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tally } from "@/components/ui/tally"
import { day, PAPERS, sameDay, STAGES, SUBJECTS, TODAY, type Comment, type Paper } from "./data"
import { Arrive, Heading, SubjectDot } from "./parts"

/** Gone through is ticked, where it is now is highlighted, what is still to come is dashed pencil. */
function Step({ paper, i }: { paper: Paper; i: number }) {
  const at = STAGES.indexOf(paper.stage)
  if (i < at || paper.stage === "Accepted") return <><Icon name="check" className="mx-auto text-green" /><span className="sr-only">Done</span></>
  if (i === at) return <span className="ll-swipe block px-1 py-1.5 text-sm leading-tight font-bold whitespace-nowrap"><span className="sr-only">Now, for </span>{paper.since}</span>
  return <><span aria-hidden className="mx-auto block w-8 border-t-[1.5px] border-dashed border-pencil-mark" /><span className="sr-only">To come</span></>
}

const Due = ({ p }: { p: Paper }) => p.due ? (sameDay(p.due, new Date(2026, 8, 18)) ? <Circled tone="red" animate delay={500} className="mx-2">tomorrow</Circled> : <>{day(p.due)}</>) : <span className="text-muted-foreground">no date</span>

export default function Papers({ comments }: { comments: Comment[] }) {
  const open = comments.filter((c) => !c.resolved).length
  const [pick, setPick] = React.useState(new Date(2026, 8, 18))
  const then = PAPERS.filter((p) => sameDay(p.due, pick))
  const carry = <Button asChild className="max-md:min-h-11"><a href="#/papers/lamps"><Icon name="book-open" />Carry on reading</a></Button>
  return (
    <>
      <Heading rest="Papers in" word="progress" sub="Five papers, one due tomorrow" action={carry} />
      <Arrive id="papers" className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <Card tilt={false} tape="corner" className="px-3 py-4 md:px-6 lg:col-span-2">
          <div className="max-md:hidden"><Table>
            <TableHeader><TableRow><TableHead>Paper</TableHead>{STAGES.map((s) => <TableHead key={s} className="px-1.5 text-center">{s}</TableHead>)}<TableHead className="text-end">Due</TableHead></TableRow></TableHeader>
            <TableBody>{PAPERS.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="whitespace-normal"><a href={`#/papers/${p.id}`} className="font-script text-xl leading-tight font-bold underline-offset-4 outline-none hover:underline focus-visible:ll-swipe">{p.title}</a><span className="flex flex-wrap gap-x-3 text-sm text-ink-soft"><SubjectDot name={p.subject} />{p.authors}</span></TableCell>
                {STAGES.map((s, i) => <TableCell key={s} className="px-1.5 text-center"><Step paper={p} i={i} /></TableCell>)}
                <TableCell className="ll-num text-end whitespace-nowrap"><Due p={p} /></TableCell>
              </TableRow>
            ))}</TableBody>
          </Table></div>
          <ul className="divide-y divide-dashed divide-pencil-mark md:hidden">{PAPERS.map((p) => {
            const at = STAGES.indexOf(p.stage)
            return (
              <li key={p.id}><a href={`#/papers/${p.id}`} className="grid gap-1.5 px-1 py-3.5 outline-none active:ll-swipe focus-visible:ll-swipe">
                <span className="font-script text-[1.35rem] leading-tight font-bold">{p.title}</span>
                <span className="flex items-center justify-between gap-3 text-[15px]"><SubjectDot name={p.subject} /><span className="ll-num"><Due p={p} /></span></span>
                <span className="flex items-center gap-1.5 text-[15px]">
                  {STAGES.map((s, i) => i === at && p.stage !== "Accepted" ? <span key={s} className="ll-swipe px-1.5 font-bold">{s}, {p.since}</span>
                    : i <= at ? <Icon key={s} name="check" size={16} className="text-green" />
                    : <i key={s} aria-hidden className="w-4 border-t-[1.5px] border-dashed border-pencil-mark" />)}
                  {p.stage === "Accepted" ? <span className="font-bold">Accepted {p.since}</span> : null}
                </span>
              </a></li>
            )
          })}</ul>
        </Card>
        <Card stock="index-card" className="relative gap-3 px-4 py-4 md:px-6">
          {then[0] ? <EdgeFlag tone={SUBJECTS[then[0].subject]} top={16} /> : null}
          <h2 className="font-script text-2xl font-bold">Due this week</h2>
          <DayStrip from={new Date(2026, 8, 14)} today={TODAY} value={pick} onChange={setPick} locale="en-GB" events={(d) => PAPERS.filter((p) => sameDay(p.due, d)).map((p) => SUBJECTS[p.subject])} />
          <p role="status" className="min-h-13 text-[17px] leading-snug">{then.length ? <>{then[0].next}, for <a className="text-ink-you underline underline-offset-4" href={`#/papers/${then[0].id}`}>{then[0].title}</a>.</> : `Nothing is due on ${pick.toLocaleDateString("en-GB", { weekday: "long" })}.`}</p>
        </Card>
        <StickyNote color="yellow" fastener="pin" className="w-full max-w-60 justify-self-center">
          <StickyNoteTitle><h2>{open ? "Needs you" : "All answered"}</h2></StickyNoteTitle>
          <StickyNoteContent>{open ? <>Comments open: <Tally count={open} size="md" label={`${open}`} /></> : "Every comment is resolved."}</StickyNoteContent>
          <StickyNoteFooter><a className="inline-flex min-h-8 items-center text-ink-you underline underline-offset-4" href="#/papers/lamps">Fewer moths under white lamps</a></StickyNoteFooter>
        </StickyNote>
      </Arrive>
    </>
  )
}

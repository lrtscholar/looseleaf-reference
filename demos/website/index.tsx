import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Desk } from "@/components/ui/desk"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { OnLines } from "@/components/extras/on-lines"
import { IndexCard, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card"
import { Lettering } from "@/components/ui/lettering"
import { Page, PageContent, PageHeader, PageTitle } from "@/components/ui/page"
import { Paper } from "@/components/ui/paper"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Reveal } from "@/components/ui/reveal"
import { Stamp } from "@/components/ui/stamp"
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Ticket, TicketBody, TicketDescription, TicketNumber, TicketStub, TicketTitle } from "@/components/ui/ticket"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { Underline } from "@/components/ui/underline"

const TODAY = new Date(2026, 8, 17)

/** A landing page for an imaginary planner. Each section lies on a different paper.
 * Motion: the headline is there at once, its phrase is highlighted, the sticky note is tossed on the calendar, each section arrives as you reach it. */
export default function Website() {
  return (
    <Desk className="overflow-x-clip" objects={false}>
      <Paper as="header" stock="slip" tilt={false} shadow="slip" className="relative z-10">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-5 px-4 py-3 sm:px-8"><a href="#top" className="me-auto font-script text-2xl font-bold">Fernweek</a><a className="hidden sm:inline" href="#how">How it works</a><a className="hidden sm:inline" href="#questions">Questions</a><Button size="sm" variant="outline">Sign in</Button></nav>
      </Paper>
      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-24 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Lettering as="h1" size="lg" tone="tangerine">Plan a week you can keep</Lettering>
            <p className="mt-6 max-w-md text-xl leading-relaxed text-ink">Fernweek is a <Highlight animate delay={300}>paper planner on your phone</Highlight>. Write it down, tick it off, and leave Sunday empty.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4"><Button size="lg">Start a week</Button><Button size="lg" variant="outline">See a sample</Button></div>
          </div>
          <div className="relative mx-auto grid w-full max-w-md justify-items-center pb-8">
            <Card tape="corner" className="w-fit px-3 py-4"><Calendar mode="single" today={TODAY} defaultMonth={TODAY} selected={new Date(2026, 8, 24)} disabled={{ before: TODAY }} /></Card>
            <Reveal effect="toss" delay={0.5} className="absolute -bottom-12 start-0 w-40 sm:-start-6"><StickyNote color="pink"><StickyNoteTitle>Sunday</StickyNoteTitle><StickyNoteContent>Nothing. On purpose.</StickyNoteContent></StickyNote></Reveal>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8" aria-labelledby="why">
          <h2 id="why" className="font-script text-4xl font-bold">Three <Underline animate>small</Underline> habits</h2>
          <Reveal effect="drop" stagger={0.09} threshold={0.15} className="mt-8 grid items-start gap-8 pe-4 md:grid-cols-3">
            <IndexCard className="relative"><EdgeFlag tone="tomato" top={14} /><IndexCardHeader><IndexCardTitle><h3>Write</h3></IndexCardTitle></IndexCardHeader><OnLines><p>One line for each thing. If it needs two, it is two things.</p></OnLines></IndexCard>
            <Card fastener="pin" className="md:mt-8"><CardHeader><CardTitle><h3>Tick</h3></CardTitle><CardDescription>With a real pen stroke</CardDescription></CardHeader><CardContent>The tick is written, then the words are crossed out. It is oddly pleasing.</CardContent></Card>
            <Polaroid className="mx-auto"><PolaroidImage scene="hills" develop /><PolaroidCaption>Rest</PolaroidCaption></Polaroid>
          </Reveal>
        </section>
        <section id="how" className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
          <Page tape="both" holes="start"><PageHeader><PageTitle>How a week goes</PageTitle></PageHeader><PageContent>
            <Timeline><TimelineItem state="done" title="Monday, five minutes" time="8:00">Move over what is left from last week.</TimelineItem><TimelineItem state="now" title="Every morning, one look" time="7:45">Three things for today. No more.</TimelineItem><TimelineItem title="Friday, count the ticks" time="17:00">Then close the notebook.</TimelineItem></Timeline>
          </PageContent></Page>
        </section>
        <section id="questions" className="mx-auto max-w-3xl px-4 py-16 sm:px-8"><h2 className="mb-6 font-script text-4xl font-bold">Questions people ask</h2>
          <Card tilt={false} className="px-6 py-3"><Accordion type="single" collapsible defaultValue="a"><AccordionItem value="a"><AccordionTrigger>Does it work offline?</AccordionTrigger><AccordionContent>Yes. It saves on the phone first and sends later.</AccordionContent></AccordionItem><AccordionItem value="b"><AccordionTrigger>Can I share a week?</AccordionTrigger><AccordionContent>With one person or the whole house.</AccordionContent></AccordionItem></Accordion></Card>
        </section>
        <section className="mx-auto max-w-2xl px-4 py-16 sm:px-8"><Reveal effect="drop"><Ticket stock="kraft" className="mx-auto"><TicketBody><TicketTitle>Good for one calm week</TicketTitle><TicketDescription>Free, no card needed. Keep it if you like it.</TicketDescription><Button variant="outline" className="mt-4 w-fit"><Icon name="arrow-right" />Claim it</Button></TicketBody><TicketStub><TicketNumber>No. 0042</TicketNumber></TicketStub></Ticket></Reveal></section>
      </main>
      <Paper as="footer" stock="kraft" edge={{ top: "torn" }} size={[1280, 180]} tilt={false}><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-12 sm:px-8"><p>Fernweek, made slowly.</p><Stamp text="MADE BY HAND" ink="red" w={170} /></div></Paper>
    </Desk>
  )
}

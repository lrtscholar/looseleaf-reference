// Six slides, laid out 960 px wide. To PDF and PNG: node tools/slides.mjs <url> out
import type { ReactNode } from "react"
import { SlideSheet } from "@/components/extras/slide-sheet"
import { Timeline, TimelineItem } from "@/components/extras/timeline"
import { BarChart, ChartContainer } from "@/components/ui/chart"
import { Circled } from "@/components/ui/circled"
import { Highlight } from "@/components/ui/highlight"
import { Lettering } from "@/components/ui/lettering"
import { Mascot } from "@/components/ui/mascot"
import { Paper } from "@/components/ui/paper"
import { Quote, QuoteAttribution, QuoteText } from "@/components/ui/quote"
import { Stamp } from "@/components/ui/stamp"
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Tally } from "@/components/ui/tally"
import { Ticket, TicketBody, TicketDescription, TicketNumber, TicketStub, TicketTitle } from "@/components/ui/ticket"
import { WeekRow } from "./week-row"

const FOOT = "Fernhill Library, an invented example. All figures are made up."
const visits = [["Mon", 38], ["Tue", 112], ["Wed", 126], ["Thu", 118], ["Fri", 41]].map(([day, n]) => ({ day, n }))

function Row({ label, children }: { label: string; children: ReactNode }) {
  return <div className="flex items-center justify-between gap-3 border-b border-pencil-mark/50 py-1.5 last:border-0"><dt>{label}</dt><dd className="ll-num font-bold">{children}</dd></div>
}

export default function Slides() {
  return (
    <main className="grid w-[960px]">
      {/* 1. Cover */}
      <SlideSheet tape="both" seed="cover">
        <div className="flex h-full items-center gap-10">
          <div className="flex-1">
            <Lettering as="h1" tone="tangerine" className="text-[68px] leading-[1.08]">Why we moved our library to four days a week</Lettering>
            <p className="mt-6 text-[22px]">Same 40 hours, at times people can come.</p>
            <p className="mt-1 text-[16px] text-muted-foreground">Fernhill Library, an invented example</p>
          </div>
          <Mascot pose="wave" size={170} />
        </div>
      </SlideSheet>

      {/* 2. Chart */}
      <SlideSheet stock="graph" seed="chart" kicker="The problem: average visits per open day, spring 2026" title="Mondays and Fridays were nearly empty" footer={FOOT} page={2}>
        <ChartContainer config={{ n: { label: "Visits", color: "var(--chart-2)" } }} className="aspect-auto h-[280px] w-full text-[16px]">
          <BarChart animate={false} data={visits} xKey="day" label="Average visits per open day, spring 2026" annotations={[{ at: "min", text: "our quietest day", pen: "red", dx: 22 }]} />
        </ChartContainer>
      </SlideSheet>

      {/* 3. Comparison */}
      <SlideSheet stock="kraft" seed="compare" kicker="What changed" title="One day fewer, not one hour less" footer={FOOT} page={3} bodyClassName="text-[17px]">
        <div className="grid h-full grid-cols-2 items-center gap-9">
          <Paper stock="slip" fastener="clip" seed="before" className="px-6 py-4">
            <h3 className="font-script text-[28px] leading-tight font-bold">Before</h3>
            <WeekRow open={["Mon", "Tue", "Wed", "Thu", "Fri"]} />
            <dl className="mt-2">
              <Row label="Hours a week">40</Row>
              <Row label="Evenings open">none</Row>
              <Row label="Visits a week">435</Row>
            </dl>
          </Paper>
          <Paper stock="card" fastener="pin" seed="after" className="px-6 py-4">
            <h3 className="font-script text-[28px] leading-tight font-bold">Four-day trial</h3>
            <WeekRow open={["Tue", "Wed", "Thu", "Sat"]} added="Sat" />
            <dl className="mt-2">
              <Row label="Hours a week">40</Row>
              <Row label="Evenings open"><Tally count={3} label="3 evenings" /></Row>
              <Row label="Visits a week"><Circled tone="blue" className="me-2">522</Circled></Row>
            </dl>
          </Paper>
        </div>
      </SlideSheet>

      {/* 4. Quote */}
      <SlideSheet stock="index-card" rules="none" tape="corner" seed="quote" kicker="From the trial" footer={FOOT} page={4}>
        <div className="grid h-full place-content-center">
          <Quote className="max-w-[700px]">
            <QuoteText className="text-[40px] leading-[1.3]">I only ever saw the library with its lights off. Now I come in <Highlight>after work on Thursdays</Highlight>.</QuoteText>
            <QuoteAttribution className="mt-4 text-[19px]">Rosa, nurse and member (an invented person)</QuoteAttribution>
          </Quote>
        </div>
      </SlideSheet>

      {/* 5. Timeline */}
      <SlideSheet stock="paper" seed="time" kicker="How we got here" title="We counted, asked, tried it, then voted" footer={FOOT} page={5}>
        <div className="flex h-full items-center gap-14">
          <Timeline className="flex-1">
            <TimelineItem state="done" title="Counted every visit for ten weeks" time="March 2026" />
            <TimelineItem state="done" title="Asked 214 members when they are free" time="June 2026" />
            <TimelineItem state="done" title="Tried four days for eight weeks" time="September 2026" />
            <TimelineItem state="done" title="Board voted, 7 to 1" time="December 2026" />
            <TimelineItem state="now" title="Four days a week, for good" time="5 January 2027" />
            <TimelineItem state="next" title="Check the numbers again" time="June 2027" />
          </Timeline>
          <StickyNote color="yellow" fastener="pin" className="w-[200px]">
            <StickyNoteTitle>The one no</StickyNoteTitle>
            <StickyNoteContent>“What about Friday story time?” It moved to Saturday at 10.</StickyNoteContent>
          </StickyNote>
        </div>
      </SlideSheet>

      {/* 6. The ask */}
      <SlideSheet stock="paper" tape="top" seed="ask" kicker="What we ask of you" title="Come and see us one evening" footer={FOOT} page={6}>
        <div className="relative mx-auto grid h-full w-[700px] place-content-center pb-6">
          <Ticket stock="kraft" role="group" aria-label="Invitation" className="w-[700px] max-w-none">
            <TicketBody className="px-9 py-7">
              <TicketTitle className="text-[42px] leading-tight">Open until eight</TicketTitle>
              <TicketDescription className="text-[20px]">Tuesday, Wednesday and Thursday, 10 to 8.<br />Saturday, 9 to 7.</TicketDescription>
            </TicketBody>
            <TicketStub><TicketNumber>5 Jan</TicketNumber></TicketStub>
          </Ticket>
          <Stamp text="STILL FREE" ink="green" w={170} className="absolute right-[150px] bottom-8" />
        </div>
      </SlideSheet>
    </main>
  )
}

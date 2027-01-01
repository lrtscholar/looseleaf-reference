import * as React from "react"

import { Booking } from "./booking"
import { EdgeFlag } from "@/components/extras/edge-flag"
import { WriteOn } from "@/components/extras/write-on"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Callout } from "@/components/ui/callout"
import { Card } from "@/components/ui/card"
import { Circled } from "@/components/ui/circled"
import { Desk } from "@/components/ui/desk"
import { Doodle } from "@/components/ui/doodle"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { OnLines } from "@/components/extras/on-lines"
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card"
import { LabelTag, LabelTagDescription, LabelTagPrice, LabelTagTitle } from "@/components/ui/label-tag"
import { Lettering } from "@/components/ui/lettering"
import { Mascot } from "@/components/ui/mascot"
import { Page, PageContent, PageHeader, PageTitle } from "@/components/ui/page"
import { Paper } from "@/components/ui/paper"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Reveal } from "@/components/ui/reveal"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Stamp } from "@/components/ui/stamp"
import { Sticker } from "@/components/ui/sticker"
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Strike } from "@/components/ui/strike"
import { Tally } from "@/components/ui/tally"
import { Underline } from "@/components/ui/underline"
import { CLASSES, FAQ, STEPS, TEACHERS, euro, type ClassId, type PotClass } from "./data"

const LINKS = [["Classes", "#classes"], ["How it is made", "#how"], ["Teachers", "#teachers"], ["Prices", "#prices"], ["Questions", "#questions"]]
const wrap = "mx-auto max-w-6xl px-4 sm:px-8"
const h2 = "font-script text-4xl font-bold sm:text-5xl"

function Bar() {
  // closing the sheet hands focus back to the menu button at the top, which would undo the jump: jump after it has closed
  const goal = React.useRef<string | null>(null)
  return (
    <Paper as="header" stock="slip" tilt={false} shadow="slip" className="relative z-10">
      <nav aria-label="Main" className={`${wrap} flex items-center gap-6 py-2.5`}>
        <a href="#top" className="me-auto flex min-h-11 items-center gap-2 font-script text-2xl font-bold"><Icon name="bowl" size={32} tone="doodle" />Low Shelf</a>
        {LINKS.map(([t, h]) => <a key={h} href={h} className="hidden decoration-2 underline-offset-4 hover:underline lg:inline">{t}</a>)}
        <Button asChild variant="outline" className="hidden sm:inline-flex"><a href="#book">Save a stool</a></Button>
        <Sheet>
          <SheetTrigger asChild><Button variant="outline" size="icon" aria-label="Menu" className="size-11 lg:hidden"><Icon name="menu" /></Button></SheetTrigger>
          <SheetContent side="right" onCloseAutoFocus={(e) => { if (!goal.current) return; e.preventDefault(); document.querySelector(goal.current)?.scrollIntoView(); goal.current = null }}>
            <SheetHeader><SheetTitle>Low Shelf</SheetTitle><SheetDescription>Six wheels, one kiln, open since 2011.</SheetDescription></SheetHeader>
            <div className="grid px-4">{[...LINKS, ["Save a stool", "#book"]].map(([t, h]) => <SheetClose asChild key={h}><a href={h} onClick={() => { goal.current = h }} className="flex min-h-12 items-center text-lg">{t}</a></SheetClose>)}</div>
          </SheetContent>
        </Sheet>
      </nav>
    </Paper>
  )
}

function Hero() {
  return (
    <section className={`${wrap} grid items-center gap-14 pt-14 pb-24 lg:grid-cols-[1.1fr_1fr] lg:pt-20`}>
      <div>
        <Lettering as="h1" size="xl" tone="tangerine">Make a bowl that wobbles</Lettering>
        <p className="mt-6 max-w-md text-xl leading-relaxed">Low Shelf is a small pottery studio with six wheels. Come for one evening and <Highlight animate delay={300}>leave with clay in your hair</Highlight>.</p>
        <div className="mt-8 flex flex-wrap items-center gap-4"><Button asChild size="lg" className="min-h-11"><a href="#book">Save a stool</a></Button><Button asChild size="lg" variant="outline" className="min-h-11"><a href="#classes">See the classes</a></Button></div>
      </div>
      <div className="relative mx-auto w-full max-w-md pb-12">
        <Reveal effect="drop"><Card tape="corner" className="relative ms-auto w-full max-w-88 items-center px-6 pt-10 pb-20 sm:pb-8">
          <WriteOn name="pottery-wheel" size={264} pace={2.4} delay={0.35} label="A drawing of a pot turning on a wheel" />
          <p className="self-stretch text-end text-sm text-muted-foreground sm:pe-12">wheel no. 4</p>
        </Card></Reveal>
        <Reveal effect="toss" delay={0.7} className="absolute -bottom-6 start-0 w-44"><StickyNote color="yellow"><StickyNoteTitle>Thursday</StickyNoteTitle><StickyNoteContent><span className="flex flex-wrap items-center gap-2">stools left <Tally count={3} size="sm" tone="red" label="3" /></span></StickyNoteContent></StickyNote></Reveal>
        <Reveal effect="pop" delay={1.1} className="absolute -end-3 bottom-4 sm:-end-8"><Sticker name="first-mug" size={104} rotate={7} /></Reveal>
      </div>
    </section>
  )
}

const HOLD = [{ tape: "top" as const }, { fastener: "pin" as const }, { fastener: "clip" as const }, {}]
function ClassCard({ c, i, onPick }: { c: PotClass; i: number; onPick: (id: ClassId) => void }) {
  const full = c.left === 0
  return (
    <div className="relative">
      <IndexCard {...HOLD[i]} className="relative h-full max-w-none" aria-labelledby={`k-${c.id}`} role="group">
        <EdgeFlag tone={c.tone} top={62}>{c.kind}</EdgeFlag>
        <IndexCardHeader><IndexCardTitle><h3 id={`k-${c.id}`}>{c.name}</h3></IndexCardTitle></IndexCardHeader>
        <IndexCardContent className="flex flex-1 flex-col"><OnLines className="flex flex-1 flex-col">
          <div className="flow-root">
            <div aria-hidden className="float-end ms-3 me-8 -mt-1 h-23">{c.id === "family" ? <Sticker name="first-mug" size={88} /> : <Doodle name={c.art} size={92} />}</div>
            <p>{c.when}</p><p>{c.hours}, <span className="ll-num">{euro(c.price)}</span></p><p>{c.text}</p>
          </div>
          <div className="mt-auto flex min-h-15 items-end justify-between gap-3 pt-[15px]">
            {full ? <p>next places in spring</p> : <p className="flex items-center gap-2">stools left <Tally count={c.left} size="sm" label={String(c.left)} /></p>}
            <Button variant="outline" className="min-h-11" disabled={full} asChild={!full}>{full ? "Full" : <a href="#book" onClick={() => onPick(c.id)}>Pick this<span className="sr-only">: {c.name}</span></a>}</Button>
          </div>
        </OnLines></IndexCardContent>
      </IndexCard>
      {full ? <span className="absolute -top-5 end-6"><Stamp text="FULL" ink="red" w={104} tilt={6} label="Fully booked" /></span> : null}
    </div>
  )
}

function Tag({ title, text, price, was, best, tone }: { title: string; text: string; price: string; was?: string; best?: boolean; tone: "paper" | "kraft" | "sticky-yellow" }) {
  return (
    <LabelTag stock={tone} twine={best ? "tomato" : "natural"} className="min-h-64 w-full max-w-64 px-5 pb-6">
      <LabelTagTitle><h3>{title}</h3></LabelTagTitle>
      <LabelTagDescription className="text-base">{text}</LabelTagDescription>
      <LabelTagPrice className="text-3xl">{was ? <span className="me-4 text-xl text-ink"><span className="sr-only">was </span><Strike animate>{was}</Strike></span> : null}{best ? <Circled animate delay={400} tone="blue">{price}</Circled> : price}</LabelTagPrice>
    </LabelTag>
  )
}

export default function App() {
  const [cls, setCls] = React.useState<ClassId>("wheel")
  return (
    <Desk className="overflow-x-clip [&_section[id]]:scroll-mt-6" objects={false}>
      <Bar />
      <main id="top">
        <Hero />

        <section id="classes" className={`${wrap} py-16`} aria-labelledby="t-classes">
          <h2 id="t-classes" className={h2}>Four ways to get <Underline animate>muddy</Underline></h2>
          <Reveal effect="drop" stagger={0.08} threshold={0.1} className="mt-12 grid gap-x-16 gap-y-12 pe-10 md:grid-cols-2">
            {CLASSES.map((c, i) => <ClassCard key={c.id} c={c} i={i} onPick={setCls} />)}
          </Reveal>
        </section>

        <section id="how" className={`${wrap} py-16`} aria-labelledby="t-how">
          <Page width="full" holes="start" tilt={0.2} seed="how">
            <PageHeader><PageTitle as="h2" id="t-how">From lump to bowl</PageTitle></PageHeader>
            <PageContent>
              <ol className="grid gap-10 pt-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="relative grid content-start gap-2">
                    <WriteOn name={s.art} size={128} pace={1.4} delay={i * 0.45} />
                    <h3 className="font-script text-3xl font-bold"><span className="me-3 text-ink-you">{i + 1}</span>{s.title}</h3>
                    <p>{s.text}</p>
                    <p className="text-sm text-muted-foreground">{s.when}</p>
                    {i < 3 ? <Icon name="arrow-right" size={28} className="absolute end-2 top-14 hidden lg:block" /> : null}
                  </li>
                ))}
              </ol>
            </PageContent>
          </Page>
        </section>

        <section id="teachers" className={`${wrap} py-16`} aria-labelledby="t-teach">
          <h2 id="t-teach" className={h2}>Three pairs of <Highlight animate tone="yellow">hands</Highlight></h2>
          <Reveal effect="drop" stagger={0.09} threshold={0.1} className="mt-12 grid justify-items-center gap-12 md:grid-cols-3">
            {TEACHERS.map((t, i) => (
              <Polaroid key={t.name} className={i === 1 ? "w-72 md:mt-10" : "w-72"} {...[{ tape: "top" as const, tapeKind: "washi-stripes" as const }, { fastener: "pin" as const }, {}][i]}>
                <PolaroidImage><div className="grid size-full place-items-center bg-index-card"><Doodle name={t.art} size={168} label={`Drawn: something ${t.name} made`} /></div></PolaroidImage>
                <PolaroidCaption><h3>{t.name}</h3></PolaroidCaption>
                <div className="px-1 pb-4 text-center"><p className="font-bold">{t.role}</p><p>{t.text}</p></div>
              </Polaroid>
            ))}
          </Reveal>
        </section>

        <section id="prices" className={`${wrap} py-16`} aria-labelledby="t-prices">
          <h2 id="t-prices" className={h2}>Clay, glaze and fire included</h2>
          <div className="relative mt-10 grid items-start justify-items-center gap-x-10 gap-y-12 md:grid-cols-3">
            <Tag tone="kraft" title="One evening" text="Any class on the board, and the one pot you like best." price="from €36" />
            <div className="grid w-full justify-items-center gap-6">
            <Tag tone="sticky-yellow" title="Four evenings" text="The same stool four weeks running. This is when it starts to work." was="€192" price="€168" best />
              <p><Callout animate delay={800} direction="up" className="font-script text-2xl">half an evening free</Callout></p>
            </div>
            <Tag tone="paper" title="Open shelf" text="A month of free wheel time for people who have done four evenings." price="€110" />
          </div>
        </section>

        <section id="questions" className={`${wrap} grid items-start gap-12 py-16 lg:grid-cols-[17rem_1fr]`} aria-labelledby="t-faq">
          <div className="grid gap-6"><h2 id="t-faq" className={h2}>People ask us</h2><Mascot pose="shrug" size={120} className="hidden lg:block" /></div>
          <Paper rules="ruled" tape="corner" tilt={0.15} seed="faq" className="min-w-0 pt-11 pe-5 pb-7 ps-14 text-[17px] leading-7">
            <Accordion type="single" collapsible defaultValue="q0">
              {FAQ.map((f, i) => (
                <AccordionItem key={f.q} value={`q${i}`} className="pb-0 [&>[data-slot=accordion-rule]]:hidden">
                  <AccordionTrigger className="min-h-14 items-end pt-7 pb-0 text-[17px] leading-7 [&>[data-chevron]]:mt-0 [&>[data-chevron]]:mb-1.5">{f.q}</AccordionTrigger>
                  <AccordionContent className="pb-0 text-[17px] leading-7"><p>{f.a}</p></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Paper>
        </section>

        <section id="book" className={`${wrap} py-16`} aria-label="Book a class"><Booking cls={cls} onCls={setCls} /></section>
      </main>
      <Paper as="footer" stock="kraft" edge={{ top: "torn" }} tilt={false} className="mt-16">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-8 py-14`}>
          <div className="grid gap-1"><p className="font-script text-2xl font-bold">Low Shelf Pottery</p><p>Behind the bakery, 7 Slip Lane. Open Wednesday to Sunday.</p><p className="text-sm">A made-up studio. Nothing you book here is real.</p></div>
          <Stamp text="FIRED TWICE" ink="red" w={180} />
        </div>
      </Paper>
    </Desk>
  )
}

import type { ReactNode } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Attachment, AttachmentContent, AttachmentMedia, AttachmentTitle } from "@/components/ui/attachment"
import { AvatarGroup, AvatarGroupCount, Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bookmark } from "@/components/ui/bookmark"
import { Bracket } from "@/components/ui/bracket"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Callout } from "@/components/ui/callout"
import { Card } from "@/components/ui/card"
import { BarChart, ChartContainer } from "@/components/ui/chart"
import { Circled } from "@/components/ui/circled"
import { FieldError } from "@/components/ui/field"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card"
import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { LabelTag, LabelTagPrice, LabelTagTitle } from "@/components/ui/label-tag"
import { Lettering } from "@/components/ui/lettering"
import { Mascot } from "@/components/ui/mascot"
import { Napkin, NapkinContent, NapkinTitle } from "@/components/ui/napkin"
import { Notebook, NotebookPage, NotebookTitle } from "@/components/ui/notebook"
import { Page } from "@/components/ui/page"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Receipt, ReceiptBarcode, ReceiptLine, ReceiptLines, ReceiptTotal } from "@/components/ui/receipt"
import { Stamp } from "@/components/ui/stamp"
import { Sticker } from "@/components/ui/sticker"
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Strike } from "@/components/ui/strike"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tally } from "@/components/ui/tally"
import { Ticket, TicketBody, TicketNumber, TicketStub, TicketTitle } from "@/components/ui/ticket"
import { Underline } from "@/components/ui/underline"

let n = 0
const F = ({ t, children }: { t: string; children: ReactNode }) => (
  <figure data-flourish={t.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="flex min-w-0 flex-col gap-3">
    <figcaption className="font-mono text-[13px] font-bold">{++n}. {t}</figcaption>
    <div className="flex flex-1 items-center justify-center px-2 py-1">{children}</div>
  </figure>
)

export default function Flourishes() {
  n = 0
  const today = new Date(2026, 8, 17)
  return (
    <div className="ll-desk grid min-h-screen grid-cols-4 content-start gap-x-8 gap-y-9 p-8 font-hand">
      <F t="Past days hatched, today underlined, chosen day circled"><Calendar mode="single" selected={new Date(2026, 8, 22)} today={today} defaultMonth={today} disabled={{ before: today }} sheet={{ stock: "card", tape: "corner" }} /></F>
      <F t="Colored flag on the card's edge">
        <div className="flex w-full flex-col gap-4 pe-4">
          {([["Recipes", "tomato"], ["Words", "sky"]] as const).map(([w, c], i) => <IndexCard key={w} flag={c} stack={i ? 0 : 2} hole={!i} className="min-h-36"><IndexCardHeader><IndexCardTitle>{w}</IndexCardTitle></IndexCardHeader><IndexCardContent>soup that forgives</IndexCardContent><IndexCardFooter><span>no. 004{i + 2}</span></IndexCardFooter></IndexCard>)}
        </div>
      </F>
      <F t="The record is circled and says why"><Card className="w-full p-4"><ChartContainer config={{ v: { label: "Sign-ups", color: "var(--chart-1)" } }} className="aspect-auto h-52 w-full"><BarChart xKey="d" label="Sign-ups" data={[["Mon", 12], ["Tue", 19], ["Wed", 8], ["Thu", 26], ["Fri", 16]].map(([d, v]) => ({ d, v }))} annotations={[{ at: "max", text: "best day!", pen: "blue" }]} /></ChartContainer></Card></F>
      <F t="Total circled in red, barcode, pinked ends"><Receipt className="w-56"><ReceiptLines><ReceiptLine qty={1} price="4.50">oat latte</ReceiptLine><ReceiptLine qty={2} price="6.20">croissant</ReceiptLine></ReceiptLines><ReceiptTotal circled>10.70</ReceiptTotal><ReceiptBarcode value="0042 1187" /></Receipt></F>
      <F t="Done: green tick, struck text"><div className="flex gap-4"><StickyNote color="yellow" done className="w-36 min-h-32"><StickyNoteTitle>ink pens</StickyNoteTitle><StickyNoteContent>two fine, one brush</StickyNoteContent></StickyNote><StickyNote color="orange" fastener="pin" curl className="w-36 min-h-32"><StickyNoteTitle>doing</StickyNoteTitle><StickyNoteContent>pinned while in progress</StickyNoteContent></StickyNote></div></F>
      <F t="Tab lifts and breaks the baseline"><Tabs defaultValue="b"><TabsList><TabsTrigger value="a">Mon</TabsTrigger><TabsTrigger value="b">Tue</TabsTrigger><TabsTrigger value="c">Wed</TabsTrigger></TabsList></Tabs></F>
      <F t="Counts as tally marks"><Card className="w-full gap-2 p-4 text-[17px]">{([["Tea", 12], ["Coffee", 7], ["Cocoa", 4]] as const).map(([w, c], i) => <div key={w} className="flex items-center justify-between"><span>{w}</span><Tally count={c} size="sm" tone={i ? "pencil" : "red"} /></div>)}</Card></F>
      <F t="Open row: chevron turned, blue margin brace"><Card className="w-full px-5 py-2"><Accordion type="single" defaultValue="a" collapsible><AccordionItem value="a"><AccordionTrigger>Does it work offline?</AccordionTrigger><AccordionContent>Yes. It keeps your page and sends it when the line is back.</AccordionContent></AccordionItem><AccordionItem value="b"><AccordionTrigger>Can I cancel?</AccordionTrigger><AccordionContent>Yes.</AccordionContent></AccordionItem></Accordion></Card></F>
      <F t="A note in the margin with an arrow"><Card className="relative w-full p-5 text-[17px]"><p>Total <Circled tone="blue" className="ms-3">$54.00</Circled></p><Callout direction="up-left" className="mt-2">ship it today</Callout></Card></F>
      <F t="A price that dropped"><Card className="w-full p-5 font-script text-3xl"><span><Strike>$24</Strike> <span className="font-bold text-red">$16</span></span></Card></F>
      <F t="One word marked in a title"><div className="flex flex-col gap-4 font-script text-3xl font-bold"><span>Welcome <Underline tone="blue" weight="brush">back</Underline></span><span>Good to see <Circled tone="blue">you</Circled></span><span>Create your <Highlight>account</Highlight></span></div></F>
      <F t="Second color a hair off register"><Lettering size="lg" tone="tomato">Write it down.</Lettering></F>
      <F t="Holes show the desk, coffee ring"><Page holes="start" stain width="full" className="w-full"><span className="font-script text-2xl font-bold">For the binder</span><p className="mt-2">Three holes, gummed rings.</p></Page></F>
      <F t="Wire through punched holes, pages beneath"><Notebook className="w-full"><NotebookPage><NotebookTitle>Field notes</NotebookTitle><p>Text sits on the lines.</p></NotebookPage></Notebook></F>
      <F t="Real bites and holes, red serial"><Ticket className="w-full"><TicketBody><TicketTitle>Admit one</TicketTitle></TicketBody><TicketStub><TicketNumber>0042</TicketNumber></TicketStub></Ticket></F>
      <F t="Creases catch the light"><Napkin stain className="w-full"><NapkinTitle>The idea</NapkinTitle><NapkinContent>a shop made of paper</NapkinContent></Napkin></F>
      <F t="Ghost of the ribbon, then the ribbon"><div className="flex gap-8"><Bookmark aria-label="Save" /><Bookmark aria-label="Saved" defaultPressed /><Bookmark aria-label="Saved" color="teal" defaultPressed /></div></F>
      <F t="Twine, eyelet and a swing"><div className="flex gap-6"><LabelTag><LabelTagTitle>Sale</LabelTagTitle><LabelTagPrice>12.00</LabelTagPrice></LabelTag><LabelTag stock="sticky-yellow"><LabelTagTitle>New</LabelTagTitle></LabelTag></div></F>
      <F t="Pinned, taped and clipped, never alike"><div className="flex gap-5"><Polaroid fastener="pin" className="w-32"><PolaroidImage scene="sea" /><PolaroidCaption>june</PolaroidCaption></Polaroid><Polaroid tape="top" tapeKind="washi-dots" className="w-32"><PolaroidImage scene="house" /><PolaroidCaption>gran's</PolaroidCaption></Polaroid></div></F>
      <F t="A stamp or sticker over an edge"><Card className="relative w-full p-5 pb-12"><span className="font-script text-2xl font-bold">Invoice 031</span><p>Twelve notebooks</p><Stamp text="PAID" ink="green" className="absolute end-1 -bottom-7" /><Sticker name="rocket" size={56} className="absolute -end-4 -top-5" /></Card></F>
      <F t="An error keeps its words"><div className="flex w-full flex-col gap-1.5"><Label required htmlFor="e">Email</Label><Input id="e" defaultValue="ada" aria-invalid className="bg-transparent" /><FieldError>An address needs an @.</FieldError></div></F>
      <F t="Alerts differ by margin pattern"><Alert variant="warning" className="w-full"><Icon name="triangle-alert" size={16} /><AlertTitle>Careful</AlertTitle><AlertDescription>Two coats will bleed.</AlertDescription></Alert></F>
      <F t="Blue is you"><div className="flex w-full flex-col gap-3"><Bubble align="end"><BubbleContent>Can you add tags?</BubbleContent></Bubble><Bubble variant="secondary"><BubbleContent>Done. Filter row too.</BubbleContent></Bubble></div></F>
      <F t="Header over a double rule, row swiped"><Card className="w-full p-3"><Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead className="text-right">Amount</TableHead></TableRow></TableHeader><TableBody><TableRow data-state="selected"><TableCell>Mika</TableCell><TableCell className="text-right">250.00</TableCell></TableRow><TableRow><TableCell>Sam</TableCell><TableCell className="text-right">49.00</TableCell></TableRow></TableBody></Table></Card></F>
      <F t="Where you are, underlined twice"><Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#">Notes</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>March</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb></F>
      <F t="A brace with a word at its point"><div className="flex items-center gap-3"><Bracket kind="curly" side="end"><div className="pe-3 text-[17px]">Flour<br />Butter<br />Sugar</div></Bracket><span className="text-ink-you">the base</span></div></F>
      <F t="Faces circled, the rest counted"><AvatarGroup>{["Ada L", "Jo O", "Mika K"].map((a) => <Avatar key={a} size="lg"><AvatarFallback name={a}>{a[0] + a.split(" ")[1]}</AvatarFallback></Avatar>)}<AvatarGroupCount>+3</AvatarGroupCount></AvatarGroup></F>
      <F t="Keys you could press, a face peeking"><div className="relative w-full pt-14"><Mascot pose="peek" size={76} className="absolute end-6 top-0" /><Card className="w-full p-5"><span>Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> <Button size="sm" variant="link">or look around</Button></span></Card></div></F>
      <F t="A file is a slip, held by a clip"><Attachment><AttachmentMedia><Icon name="file-text" /></AttachmentMedia><AttachmentContent><AttachmentTitle>field-notes.pdf</AttachmentTitle></AttachmentContent></Attachment></F>
    </div>
  )
}

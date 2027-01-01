import * as React from "react"
import { toast } from "sonner"
import { AddButton } from "@/components/extras/add-button"
import { FreshNumber } from "@/components/extras/fresh-number"
import { Bookmark } from "@/components/ui/bookmark"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Highlight } from "@/components/ui/highlight"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note"
import { Tally } from "@/components/ui/tally"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { SUBJECTS, type Source, type Subject } from "./data"
import { Arrive, Heading, setParam, SubjectDot } from "./parts"

/** The searched words, under the highlighter wherever they turn up. */
function Found({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1
  if (i < 0) return <>{text}</>
  return <>{text.slice(0, i)}<Highlight key={q}>{text.slice(i, i + q.length)}</Highlight>{text.slice(i + q.length)}</>
}

export default function Sources({ sources, setSources, saved, setSaved, tag, query }: {
  sources: Source[]; setSources: React.Dispatch<React.SetStateAction<Source[]>>; saved: ReadonlySet<string>; setSaved: (s: ReadonlySet<string>) => void; tag: string; query: string
}) {
  const [open, setOpen] = React.useState(false)
  const [added, setAdded] = React.useState("")
  const [justSaved, setJustSaved] = React.useState("")
  const [form, setForm] = React.useState({ title: "", authors: "", tag: "Moths" as Subject })
  const [error, setError] = React.useState("")
  const q = query.trim()
  const rows = sources.filter((s) => (!tag || s.tags.includes(tag as Subject)) && (!q || `${s.title} ${s.authors} ${s.year} ${s.where} ${s.note}`.toLowerCase().includes(q.toLowerCase())))
  const clear = () => { setParam("q", ""); setParam("tag", "") }

  function keep(s: Source, on: boolean) {
    const n = new Set(saved); if (on) n.add(s.id); else n.delete(s.id)
    setSaved(n); setJustSaved(on ? s.id : "")
  }
  function add(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) return setError("Write the title first.")
    const id = `new-${Date.now()}`
    setSources((x) => [{ id, title: form.title.trim(), authors: form.authors.trim() || "Author not given", year: 2026, where: "Added by hand", tags: [form.tag], cited: 0, note: "" }, ...x])
    clear(); setAdded(id); setOpen(false); setForm({ title: "", authors: "", tag: "Moths" }); setError("")
    toast.success("Source added", { description: `Filed under ${form.tag}.` })
  }

  return (
    <>
      <Heading rest="My" word="sources" sub={<><FreshNumber value={rows.length} /> of {sources.length} shown</>} action={<Button onClick={() => setOpen(true)}><Icon name="plus" />Add a source</Button>} />
      <Arrive id="sources" className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <Card tilt={false} fastener="clip" fastenerClassName="max-md:hidden" className="gap-4 px-4 max-md:pb-24 md:px-6">
          <InputGroup className="h-11 max-w-md"><InputGroupAddon><Icon name="search" /></InputGroupAddon><InputGroupInput value={query} onChange={(e) => setParam("q", e.target.value)} placeholder="Title, author, year or note" aria-label="Search the sources" /></InputGroup>
          <ToggleGroup type="single" variant="outline" value={tag || "All"} onValueChange={(v) => v && setParam("tag", v === "All" ? "" : v)} aria-label="Show sources tagged" className="hidden md:flex">
            {["All", ...Object.keys(SUBJECTS)].map((t) => <ToggleGroupItem key={t} value={t}>{t === "All" ? t : <SubjectDot name={t as Subject} />}</ToggleGroupItem>)}
          </ToggleGroup>
          <NativeSelect className="h-11 md:hidden" aria-label="Show sources tagged" value={tag} onChange={(e) => setParam("tag", e.target.value)}><NativeSelectOption value="">Every tag</NativeSelectOption>{Object.keys(SUBJECTS).map((t) => <NativeSelectOption key={t} value={t}>{t}</NativeSelectOption>)}</NativeSelect>
          {rows.length ? (
            <ul className="divide-y divide-dashed divide-pencil-mark">{rows.map((s) => (
              <li key={s.id} className={`flex items-start gap-4 py-4 ${s.id === added ? "animate-toss" : ""}`}>
                <div className="min-w-0 flex-1">
                  <h2 className="font-script text-xl leading-tight font-bold"><Found text={s.title} q={q} /></h2>
                  <p className="text-ink-soft"><Found text={s.authors} q={q} />, <span className="ll-num"><Found text={String(s.year)} q={q} /></span>. <Found text={s.where} q={q} /></p>
                  {s.note ? <p className="mt-1 text-ink-you"><Found text={s.note} q={q} /></p> : null}
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">{s.tags.map((t) => <SubjectDot key={t} name={t} />)}<span className="inline-flex items-center gap-2">{s.cited ? <>cited <Tally count={s.cited} size="sm" label={`${s.cited} times`} /></> : "not cited yet"}</span></p>
                </div>
                <Bookmark pressed={saved.has(s.id)} onPressedChange={(on) => keep(s, on)} aria-label={`Read next: ${s.title}`} />
              </li>
            ))}</ul>
          ) : (
            <Empty className="border"><EmptyHeader><EmptyMedia pose="search" size={120} /><EmptyTitle><h2>No source like that</h2></EmptyTitle><EmptyDescription>{q ? `Nothing matches “${q}”` : "Nothing is filed"}{tag ? ` under ${tag}` : ""}.</EmptyDescription></EmptyHeader><EmptyContent><Button variant="outline" className="min-h-11" onClick={clear}>Show them all</Button></EmptyContent></Empty>
          )}
        </Card>
        <StickyNote color="green" className="w-full max-w-60 justify-self-center lg:sticky lg:top-8">
          <StickyNoteTitle><h2>Read next</h2></StickyNoteTitle>
          <StickyNoteContent>
            {saved.size ? <ul className="grid gap-2 pt-1">{sources.filter((s) => saved.has(s.id)).map((s) => <li key={s.id} className={s.id === justSaved ? "animate-soak" : undefined}>{s.title}</li>)}</ul> : "Pull a ribbon on a source to keep it here."}
          </StickyNoteContent>
        </StickyNote>
      </Arrive>
      <AddButton label="Add a source" className="fixed end-4 bottom-24 z-40 !mx-0 md:hidden" onClick={() => setOpen(true)} />
      <Drawer open={open} onOpenChange={setOpen}><DrawerContent>
        <form noValidate onSubmit={add} className="mx-auto w-full max-w-md">
          <DrawerHeader><DrawerTitle>New source</DrawerTitle><DrawerDescription>The rest can be filled in later.</DrawerDescription></DrawerHeader>
          <FieldGroup className="px-4">
            <Field data-invalid={!!error || undefined}><FieldLabel htmlFor="t">Title</FieldLabel><Input id="t" className="h-11" value={form.title} onChange={(e) => { setForm({ ...form, title: e.target.value }); setError("") }} aria-invalid={!!error || undefined} aria-describedby={error ? "t-e" : undefined} />{error ? <FieldError id="t-e">{error}</FieldError> : null}</Field>
            <Field><FieldLabel htmlFor="a">Authors</FieldLabel><Input id="a" className="h-11" value={form.authors} onChange={(e) => setForm({ ...form, authors: e.target.value })} /></Field>
            <Field><FieldLabel htmlFor="g">Tag</FieldLabel><NativeSelect id="g" className="h-11" value={form.tag} onChange={(e) => setForm({ ...form, tag: e.target.value as Subject })}>{Object.keys(SUBJECTS).map((t) => <NativeSelectOption key={t} value={t}>{t}</NativeSelectOption>)}</NativeSelect></Field>
          </FieldGroup>
          <DrawerFooter><Button size="lg" type="submit" className="min-h-11">Add it</Button></DrawerFooter>
        </form>
      </DrawerContent></Drawer>
    </>
  )
}

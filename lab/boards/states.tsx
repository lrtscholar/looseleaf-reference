import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Paper } from "@/components/ui/paper"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toggle } from "@/components/ui/toggle"

const COLS = ["rest", "hover", "pressed", "focus", "on", "invalid", "disabled"] as const
const F = { rest: {}, hover: { "data-hover": "" }, pressed: { "data-pressed": "" }, focus: { "data-focus-visible": "" }, on: {}, invalid: { "aria-invalid": true }, disabled: { disabled: true } } as const
const Row = ({ name, cell }: { name: string; cell: (c: (typeof COLS)[number]) => ReactNode }) => (
  <>
    <span className="font-mono text-sm">{name}</span>
    {COLS.map((c) => <div key={c} className="flex justify-center">{cell(c)}</div>)}
  </>
)

export default function States() {
  return (
    <div className="ll-desk min-h-screen p-8">
      <Paper stock="paper" tilt={false} className="grid grid-cols-[90px_repeat(7,minmax(0,1fr))] items-center gap-x-5 gap-y-7 p-8 font-hand">
        <span />{COLS.map((c) => <b key={c} className="text-center text-sm">{c}</b>)}
        <Row name="Button" cell={(c) => c === "on" || c === "invalid" ? "" : <Button {...F[c]}>Save</Button>} />
        <Row name="outline" cell={(c) => c === "on" || c === "invalid" ? "" : <Button variant="outline" {...F[c]}>Cancel</Button>} />
        <Row name="secondary" cell={(c) => c === "on" || c === "invalid" ? "" : <Button variant="secondary" {...F[c]}>Copy</Button>} />
        <Row name="Toggle" cell={(c) => <Toggle variant="outline" pressed={c === "on"} {...F[c]}>Bold</Toggle>} />
        <Row name="Input" cell={(c) => <Input defaultValue="Ada" className="w-24" {...F[c]} />} />
        <Row name="Checkbox" cell={(c) => <Checkbox className="size-6" checked={c === "on"} {...F[c]} />} />
        <Row name="Radio" cell={(c) => <RadioGroup value={c === "on" ? "a" : ""}><RadioGroupItem value="a" className="size-6" {...F[c]} /></RadioGroup>} />
        <Row name="Switch" cell={(c) => <Switch checked={c === "on"} {...F[c]} />} />
        <Row name="Tab" cell={(c) => <Tabs value={c === "on" ? "a" : "b"}><TabsList><TabsTrigger value="a" {...(c === "invalid" ? {} : F[c])}>Notes</TabsTrigger></TabsList></Tabs>} />
      </Paper>
    </div>
  )
}

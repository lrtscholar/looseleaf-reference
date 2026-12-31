import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Tape } from "@/components/ui/tape"
import { TAPE_KINDS } from "@/lib/ink/paper/props"
import { PropSvg } from "@/lib/ink/paper/prop-svg"
import { binderClip, clip, pin } from "@/lib/ink/paper/props"
import { Circled } from "@/components/ui/circled"

/** Bare drawings that tools/export_kit.mjs saves as SVG frames for plain HTML, Figma, email and native apps. */
export default function Frames() {
  const b = { className: "h-11 w-40", children: "" }
  return (
    <div className="flex flex-col items-start gap-8 p-10 font-hand">
      <span data-frame="button-marker"><Button seed="k1" {...b} /></span>
      <span data-frame="button-outline"><Button seed="k2" variant="outline" {...b} /></span>
      <span data-frame="button-highlighter"><Button seed="k3" variant="secondary" {...b} /></span>
      <span data-frame="button-red"><Button seed="k4" variant="destructive" {...b} /></span>
      <span data-frame="button-disabled" data-layers="rest disabled"><Button seed="k5" disabled {...b} /></span>
      <span data-frame="field"><Input seed="k6" className="h-11 w-60" /></span>
      <span data-frame="field-invalid" data-layers="invalid"><Input seed="k7" aria-invalid className="h-11 w-60" /></span>
      <span data-frame="checkbox"><Checkbox seed="k8" className="size-6" /></span>
      <span data-frame="checkbox-checked" data-layers="rest checked"><Checkbox seed="k9" checked className="size-6" /></span>
      <span data-frame="circle"><Circled tone="red"><span className="inline-block w-20 text-2xl">&nbsp;</span></Circled></span>
      {TAPE_KINDS.map((k) => <span key={k} data-frame={`tape-${k}`}><Tape kind={k} width={120} height={28} seed={k} /></span>)}
      <span data-frame="pin"><PropSvg kind="prop" res={pin("k", { tone: "tomato" } as never)} /></span>
      <span data-frame="clip"><PropSvg kind="prop" res={clip("k")} /></span>
      <span data-frame="binder-clip"><PropSvg kind="prop" res={binderClip("k")} /></span>
    </div>
  )
}

// Marks inside sheets that drop, tilt and scale: every mark must sit on its words. Checked by tools/marks-check.mjs
import { Card } from "@/components/ui/card"
import { Highlight } from "@/components/ui/highlight"
import { Reveal } from "@/components/ui/reveal"
import { Strike } from "@/components/ui/strike"
import { Underline } from "@/components/ui/underline"

const T = "It is not currently known what the effects of this replacement might be on populations of moths in market towns"
export default function Landing() {
  return (
    <div className="ll-desk grid min-h-dvh max-w-[700px] gap-8 p-10">
      {["drop", "toss", "pop"].map((e) => (
        <Reveal key={e} effect={e as "drop"}><Card className="p-6"><p className="text-lg">Towns change. <Highlight animate>{T}</Highlight>. We <Underline animate>counted moths</Underline>, <Strike animate>under lamps</Strike>.</p></Card></Reveal>
      ))}
      <div style={{ rotate: "4deg" }}><Card className="p-6"><p className="text-lg">Towns change. <Highlight>{T}</Highlight>.</p></Card></div>
    </div>
  )
}

// A row leaving a list (x-strip), for filming
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mascot } from "@/components/ui/mascot"

export default function Strip() {
  const [rows, set] = useState(["Greengrocer", "Bus, day ticket", "Weekly shop", "Cinema, two seats", "Bakery"])
  const [going, go] = useState("")
  return (
    <div className="ll-desk min-h-dvh p-8"><Card tilt={false} className="w-[420px] gap-0 p-6">
      {rows.map((r) => <div key={r} className={`flex min-h-14 items-center justify-between border-b border-pencil-mark px-2 ${going === r ? "x-strip" : ""}`} style={{ "--h": "56px" } as React.CSSProperties}
        onAnimationEnd={(e) => e.animationName === "x-strip" && set((x) => x.filter((y) => y !== r))}>{r}<Button size="sm" variant="outline" onClick={() => go(r)}>Delete</Button></div>)}
      <div className="animate-pop pt-4"><Mascot pose="wave" size={80} /></div>
    </Card></div>
  )
}

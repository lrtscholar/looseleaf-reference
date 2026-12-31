"use client"

import * as React from "react"

import { Tally } from "@/components/ui/tally"
import { cn } from "@/lib/utils"

/**
 * A count that grows by one stroke. `Tally animate` writes the whole count again; here the strokes that
 * were there stay, and only the new one is drawn. Going down is quiet. Same props as Tally.
 */
function TallyUp({ count, seed = "tally-up", className, label, ...props }: Omit<React.ComponentProps<typeof Tally>, "animate" | "show">) {
  const [step, setStep] = React.useState({ was: count, now: count })
  if (step.now !== count) setStep({ was: step.now, now: count })
  const up = step.now > step.was
  return (
    <span data-slot="tally-up" role="img" aria-label={label ?? String(count)} className={cn("inline-grid align-middle [&>*]:col-start-1 [&>*]:row-start-1", className)}>
      {up && step.was > 0 ? <Tally aria-hidden count={step.was} seed={seed} {...props} /> : null}
      <Tally aria-hidden key={step.now} animate={up} count={step.now} seed={seed} {...props} />
    </span>
  )
}

export { TallyUp }

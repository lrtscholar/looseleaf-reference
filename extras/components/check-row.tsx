"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import { Strike } from "@/components/ui/strike"
import { cn } from "@/lib/utils"

/**
 * A to-do row for phones. The whole line is the target. The felt tick is written first, then the
 * red pencil goes through the words, and the row fades to graphite. A row that loads done does not replay.
 * `disabled` is for a list that can only be read (a day gone by). The second argument of `onCheckedChange` is the row itself, for `confetti({ origin: row })`.
 */
function CheckRow({ checked, onCheckedChange, children, detail, trailing, disabled, className, ...props }: Omit<React.ComponentProps<"div">, "onChange" | "ref"> & { checked: boolean; onCheckedChange?: (c: boolean, row: HTMLElement | null) => void; detail?: React.ReactNode; trailing?: React.ReactNode; disabled?: boolean }) {
  const id = React.useId()
  const row = React.useRef<HTMLDivElement>(null)
  const [touched, setTouched] = React.useState(false)
  const [was] = React.useState(checked), write = touched || checked !== was // also when another button ticks it ("Took both")
  React.useEffect(() => { if (checked !== was) setTouched(true) }, [checked, was])
  return (
    <div ref={row} data-slot="check-row" data-done={checked || undefined} className={cn("relative flex min-h-12 items-center gap-3 py-1.5", className)} {...props}>
      <Checkbox id={id} data-touched={write ? "" : undefined} className="z-[1] size-5" disabled={disabled} checked={checked} onCheckedChange={(c) => { setTouched(true); onCheckedChange?.(c === true, row.current) }} aria-describedby={detail ? `${id}-d` : undefined} />
      <label htmlFor={id} className={cn("min-w-0 flex-1 font-hand text-[17px] leading-snug after:absolute after:inset-0", !disabled && "cursor-pointer")}>
        <Strike asChild show={checked} animate={write} delay={write ? 260 : 0}>
          <span className={cn("transition-colors duration-(--ll-dur-sheet)", checked && "text-muted-foreground")}>{children}</span>
        </Strike>
        {detail ? <span id={`${id}-d`} className="block text-sm text-muted-foreground">{detail}</span> : null}
      </label>
      {trailing ? <div className="relative z-10 flex items-center gap-1">{trailing}</div> : null}
    </div>
  )
}

export { CheckRow }

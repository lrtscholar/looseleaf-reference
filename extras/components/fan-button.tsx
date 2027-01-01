"use client"

import * as React from "react"

import { Icon, type IconName } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { cn } from "@/lib/utils"
import { AddButton } from "./add-button"

export type FanChoice = { label: string; icon: IconName; color?: "yellow" | "pink" | "blue" | "green" | "orange"; onSelect: () => void }
const TURN = [-1.4, 1.1, -0.7, 1.6]

/**
 * The round add button when there is more than one thing to add. Two to four sticky notes are tossed up from it, each says what it makes.
 * The focus goes back to the plus before `onSelect` runs, so a drawer it opens returns it there. The plus turns into a cross. Escape, a second press or a press beside it puts them away.
 */
export function FanButton({ label, choices, className }: { label: string; choices: FanChoice[]; className?: string }) {
  const [open, setOpen] = React.useState(false)
  const first = React.useRef<HTMLButtonElement>(null),
    main = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (open) first.current?.focus({ preventScroll: true })
  }, [open])
  const close = () => {
    setOpen(false)
    main.current?.focus({ preventScroll: true })
  }
  return (
    <>
      {open ? (
        <div aria-hidden className="fixed inset-0 z-(--ll-z-sticky) animate-in fade-in-0 [background:var(--ll-overlay-dim)]" onClick={close} />
      ) : null}
      <div
        data-slot="fan-button"
        className={cn("z-40 flex flex-col items-end gap-3", className)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.stopPropagation()
            close()
          }
        }}
      >
        {open ? (
          <ul className="flex flex-col items-end gap-2.5">
            {choices.map((c, i) => (
              <li key={c.label} className="animate-toss" style={{ animationDelay: `calc(var(--ll-motion) * ${(choices.length - 1 - i) * 55}ms)` }}>
                <Paper
                  stock={`sticky-${c.color ?? "yellow"}`}
                  tilt={TURN[i % 4]}
                  className="transition-[translate] duration-(--ll-dur-hover) hover:-translate-x-1"
                >
                  <button
                    ref={i === 0 ? first : undefined}
                    type="button"
                    onClick={() => {
                      close()
                      c.onSelect()
                    }}
                    className="flex min-h-12 cursor-pointer items-center gap-3 px-4 font-hand text-[17px] text-ink outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you)"
                  >
                    {c.label}
                    <Icon name={c.icon} size={22} />
                  </button>
                </Paper>
              </li>
            ))}
          </ul>
        ) : null}
        <AddButton ref={main} label={open ? "Close" : label} aria-expanded={open} onClick={() => (open ? close() : setOpen(true))}>
          <span className={cn("grid transition-[rotate] duration-(--ll-dur-pop)", open && "rotate-45")}>
            <Icon name="plus" size={28} />
          </span>
        </AddButton>
      </div>
    </>
  )
}

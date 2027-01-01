import { Dialog as Screen } from "radix-ui"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { confetti } from "@/components/ui/confetti"
import { Icon } from "@/components/ui/icon"
import { Paper } from "@/components/ui/paper"
import { Stamp } from "@/components/ui/stamp"
import { Strike } from "@/components/ui/strike"
import { StepStrip } from "@/components/extras/step-strip"
import { Picture } from "@/components/pencil/picture"
import { cn } from "@/lib/utils"
import { dayName, STEPS } from "./data"
import { Name } from "./place"
import type { Plot } from "./store"

/**
 * One step at a time over the whole screen, in a fixed order. Every step is kept the moment it is done, so the cross never has to ask.
 * Earlier steps can be looked at again; later ones open when it is their turn. Wide: the seven steps lie beside it as a list.
 */
export function JobScreen({ plot, start, onLeave }: { plot: Plot; start: number; onLeave: () => void }) {
  const n = plot.s.job.length
  const [at, setAt] = useState(start),
    [way, setWay] = useState(1),
    [ticking, setTicking] = useState(false)
  const head = useRef<HTMLHeadingElement>(null),
    first = useRef(true),
    timer = useRef(0),
    party = useRef<HTMLDivElement>(null)
  const over = at >= STEPS.length,
    step = STEPS[at],
    old = at < n && !ticking
  const go = (i: number) => {
    clearTimeout(timer.current)
    setTicking(false)
    setWay(i < at ? -1 : 1)
    setAt(i)
  }
  const finish = () => {
    if (ticking) return
    plot.step()
    setTicking(true)
    timer.current = window.setTimeout(() => {
      setTicking(false)
      setWay(1)
      setAt(at + 1)
      if (at === STEPS.length - 1) setTimeout(() => confetti({ origin: party.current ?? undefined }), 350)
    }, 900)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    head.current?.focus({ preventScroll: true })
  }, [at])
  return (
    <Screen.Root open onOpenChange={(o) => !o && onLeave()}>
      <Screen.Portal>
        <Screen.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault()
            head.current?.focus()
          }}
          onInteractOutside={(e) => e.preventDefault()}
          className="ll-desk fixed inset-0 z-(--ll-z-overlay) animate-in outline-none slide-in-from-bottom duration-(--ll-dur-drop) lg:p-7"
        >
          <div className="mx-auto grid h-full max-w-5xl gap-7 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <Paper rules="none" tilt={false} className="flex h-full min-h-0 flex-col font-hand">
              <div className="flex items-center gap-4 px-4 pt-4 lg:px-8 lg:pt-6">
                <Button variant="ghost" size="icon" className="size-11" aria-label="Leave it here" onClick={onLeave}>
                  <Icon name="x" />
                </Button>
                <StepStrip count={STEPS.length} at={over ? STEPS.length : at} label="Opening up in spring" className="flex-1" />
                <span className="whitespace-nowrap text-ink-soft">{over ? "All done" : `${at + 1} of ${STEPS.length}`}</span>
              </div>
              <div className="min-h-0 flex-1 overflow-x-clip overflow-y-auto">
                <div
                  key={at}
                  className={cn(
                    "mx-auto flex min-h-full max-w-xl animate-in flex-col justify-center gap-4 px-5 py-5 duration-(--ll-dur-sheet) fade-in-0 lg:px-8",
                    way > 0 ? "slide-in-from-right-10" : "slide-in-from-left-10",
                  )}
                >
                  {over ? (
                    <div ref={party} className="grid justify-items-center gap-4 text-center">
                      <div className="relative">
                        <Picture name="garden-gate" detailed size={220} drop />
                        <Stamp
                          text="OPEN"
                          sub="3 April"
                          ink="green"
                          w={124}
                          h={64}
                          tilt={-8}
                          className="absolute -end-14 top-2 animate-pop"
                          style={{ animationDelay: "calc(var(--ll-motion) * 420ms)", animationFillMode: "backwards" }}
                        />
                      </div>
                      <Screen.Title ref={head} tabIndex={-1} className="mt-3 font-script text-4xl leading-tight font-bold outline-none">
                        The plot is open
                      </Screen.Title>
                      <p className="text-lg leading-snug">
                        Seven steps, three pairs of hands:{" "}
                        {[...new Set(plot.s.job.map((j) => j.who))].map((w, i, a) => (
                          <span key={w}>
                            {i ? (i === a.length - 1 ? " and " : ", ") : ""}
                            <Name who={w} inside />
                          </span>
                        ))}
                        .
                      </p>
                    </div>
                  ) : (
                    <>
                      <Picture name={step.picture} detailed size={200} drop={way > 0} className="self-center" />
                      <div>
                        <p className="text-lg text-ink-soft">
                          Step {at + 1}, about {step.minutes} minutes
                        </p>
                        <Screen.Title ref={head} tabIndex={-1} className="font-script text-4xl leading-tight font-bold outline-none">
                          <Strike show={at < n} animate={ticking} tone="red">
                            {step.name}
                          </Strike>
                        </Screen.Title>
                      </div>
                      <p className="text-xl leading-snug">{step.say}</p>
                      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-dashed border-pencil-mark pt-4 text-[17px] leading-snug">
                        <dt className="text-ink-soft">Take</dt>
                        <dd>{step.need}</dd>
                        <dt className="text-ink-soft">Mind</dt>
                        <dd>{step.look}</dd>
                      </dl>
                    </>
                  )}
                </div>
              </div>
              <div className="mx-auto w-full max-w-xl px-5 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:px-8 lg:pb-7">
                <p role="status" className="min-h-7 pb-2 text-base text-ink-soft">
                  {over ? null : ticking ? (
                    <strong className="text-ink">Done, and written down.</strong>
                  ) : old ? (
                    <>
                      Done by <Name who={plot.s.job[at].who} inside />, {dayName(plot.s.job[at].day).replace(/^[TY]/, (c) => c.toLowerCase())}
                    </>
                  ) : (
                    "Stop whenever you like. It waits here for the three of you."
                  )}
                </p>
                <div className="flex gap-3">
                  {at > 0 && !over ? (
                    <Button variant="outline" size="lg" className="min-h-12 px-4" onClick={() => go(at - 1)} aria-label={`Back to step ${at}`}>
                      <Icon name="arrow-left" />
                      Back
                    </Button>
                  ) : null}
                  {over ? (
                    <Button size="lg" className="min-h-12 flex-1" onClick={onLeave}>
                      Back to the plot
                    </Button>
                  ) : old ? (
                    <Button variant="outline" size="lg" className="min-h-12 flex-1" onClick={() => go(at + 1)}>
                      {at + 1 === STEPS.length ? "To the end" : at + 1 === n ? `On to step ${n + 1}` : "Next"}
                      <Icon name="arrow-right" />
                    </Button>
                  ) : (
                    <Button size="lg" className="min-h-12 flex-1" aria-busy={ticking || undefined} onClick={finish}>
                      <Icon name="check" className={cn(!ticking && "invisible")} />
                      {at === STEPS.length - 1 ? "Done, that was the last" : "This is done"}
                    </Button>
                  )}
                </div>
              </div>
            </Paper>
            <aside aria-label="All seven steps" className="self-center max-lg:hidden">
              <Paper stock="index-card" rules="none" tilt={0.7} fastener="pin" className="px-4 pt-8 pb-4 font-hand">
                <h2 className="mb-2 font-script text-2xl font-bold">Opening up in spring</h2>
                <StepList plot={plot} at={at} onOpen={go} />
              </Paper>
            </aside>
          </div>
        </Screen.Content>
      </Screen.Portal>
    </Screen.Root>
  )
}

/** The seven steps in words. Done ones are struck and can be opened, the one to do is yellow, the rest wait. */
function StepList({ plot, at, onOpen }: { plot: Plot; at: number; onOpen: (i: number) => void }) {
  const n = plot.s.job.length
  return (
    <ol>
      {STEPS.map((x, i) => (
        <li key={x.name}>
          <button
            type="button"
            disabled={i > n}
            aria-current={i === at ? "step" : undefined}
            onClick={() => onOpen(i)}
            className={cn(
              "flex min-h-12 w-full items-center gap-3 px-2 text-start text-[17px] outline-offset-2 enabled:cursor-pointer enabled:hover:bg-hi/35 focus-visible:outline-2 focus-visible:outline-(--ll-ink-you) disabled:text-ink-muted",
              i === at && "bg-hi/50",
            )}
          >
            <span className="w-4 text-center">{i < n ? <Icon name="check" size={18} /> : i + 1}</span>
            <Strike asChild show={i < n}>
              <span>{x.name}</span>
            </Strike>
          </button>
        </li>
      ))}
    </ol>
  )
}

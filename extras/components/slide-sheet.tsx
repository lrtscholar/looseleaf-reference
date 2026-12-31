"use client"

import * as React from "react"

import { Paper, type PaperProps } from "@/components/ui/paper"
import { cn } from "@/lib/utils"

/**
 * A 16:9 slide: the desk as a thin margin, one sheet of paper, a script title, room for one idea.
 * Everything is sized from the slide's own width (cqw), so it reads the same on a wall or in a thumbnail.
 * Library parts placed inside keep their pixel sizes, so lay a deck out at 960 px wide and capture it at 2x or 3x (tools/slides.mjs).
 * If the content does not fit above the footer, the console says so.
 */
function SlideSheet({ kicker, title, footer, page, desk = true, children, className, bodyClassName, ...paper }: Omit<PaperProps, "ref" | "title"> & { kicker?: React.ReactNode; title?: React.ReactNode; footer?: React.ReactNode; page?: number; desk?: boolean; bodyClassName?: string }) {
  const body = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const el = body.current
    if (el && el.scrollHeight > el.clientHeight + 4) console.warn(`SlideSheet ${page ?? ""}: the content is ${el.scrollHeight - el.clientHeight}px too tall and runs into the footer.`)
  })
  return (
    <section data-slot="slide-sheet" className={cn("@container relative isolate aspect-video w-full overflow-hidden", desk && "ll-desk", className)}>
      <Paper tilt={0.25} {...paper} className="absolute inset-[3.2cqw] flex flex-col px-[5cqw] py-[3.6cqw]">
        {kicker ? <p className="font-hand text-[1.7cqw] text-muted-foreground">{kicker}</p> : null}
        {title ? <h2 className="font-script text-[4.6cqw] leading-[1.08] font-bold text-balance">{title}</h2> : null}
        <div ref={body} className={cn("mt-[2cqw] min-h-0 flex-1 font-hand text-[2.1cqw] leading-[1.5]", bodyClassName)}>{children}</div>
        {footer || page ? (
          <div className="flex items-end justify-between font-hand text-[1.4cqw] text-muted-foreground"><span>{footer}</span>{page ? <span className="ll-num">- {page} -</span> : null}</div>
        ) : null}
      </Paper>
    </section>
  )
}

export { SlideSheet }

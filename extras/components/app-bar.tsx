"use client"

import * as React from "react"

import { useInk } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { barRuleRecipe } from "./ink"

/** Top of a phone screen: leading action, title in script, trailing actions, one pencil rule under it. */
function AppBar({ className, leading, title, subtitle, actions, sticky = true, ...props }: Omit<React.ComponentProps<"header">, "title"> & { leading?: React.ReactNode; title: React.ReactNode; subtitle?: React.ReactNode; actions?: React.ReactNode; sticky?: boolean }) {
  const rule = useInk({ recipe: barRuleRecipe, params: {}, kind: "rule" })
  return (
    <header data-slot="app-bar" className={cn("z-30 w-full bg-paper pt-[env(safe-area-inset-top)]", sticky && "sticky top-0", className)} {...props}>
      <div className="flex min-h-14 items-center gap-2 px-3">
        {leading}
        <div className="min-w-0 flex-1 px-1">
          <h1 className="truncate pb-0.5 font-script text-[26px] leading-tight font-bold">{title}</h1>
          {subtitle ? <p className="-mt-0.5 truncate font-hand text-sm text-muted-foreground">{subtitle}</p> : null}
        </div>
        <div className="flex items-center gap-1">{actions}</div>
      </div>
      <div ref={rule.hostRef} {...rule.hostProps} className="relative isolate h-0.5 w-full">{rule.node}</div>
    </header>
  )
}

export { AppBar }

"use client"

import * as React from "react"

import { Icon } from "@/components/ui/icon"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

type SyncState = "saving" | "saved" | "offline" | "error"
const TEXT: Record<SyncState, string> = { saving: "Saving", saved: "Saved", offline: "Offline. Kept on this device.", error: "Not saved" }

/** The quiet line that says where your work is. Graphite when all is well, red pencil with a word when not. */
function SyncNote({ state, children, onRetry, className, ...props }: React.ComponentProps<"p"> & { state: SyncState; onRetry?: () => void }) {
  return (
    <p data-slot="sync-note" role="status" className={cn("inline-flex items-center gap-1.5 font-hand text-sm text-muted-foreground", state === "error" && "text-red", className)} {...props}>
      {state === "saving" ? <Spinner size={16} aria-hidden /> : <Icon name={state === "saved" ? "check" : state === "offline" ? "cloud" : "triangle-alert"} size={16} />}
      {children ?? TEXT[state]}
      {state === "error" && onRetry ? <button type="button" onClick={onRetry} className="text-ink-you underline underline-offset-4">Try again</button> : null}
    </p>
  )
}

export { SyncNote }

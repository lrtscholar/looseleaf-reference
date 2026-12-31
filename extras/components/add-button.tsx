"use client"

import * as React from "react"

import { Icon } from "@/components/ui/icon"
import { useInk, useMergedRef } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { addButtonRecipe } from "./ink"

/** A round of terracotta marker for the one thing a phone screen is for. Never two on a screen, and no other terracotta button beside it. */
function AddButton({ className, label, children, ref, ...props }: React.ComponentProps<"button"> & { label: string }) {
  const { hostRef, hostProps, node } = useInk({ recipe: addButtonRecipe, params: {}, kind: "button" })
  return (
    <button
      type="button"
      data-slot="add-button"
      data-ink-sink="self"
      aria-label={label}
      ref={useMergedRef<HTMLButtonElement>(hostRef, ref)}
      {...hostProps}
      className={cn("relative isolate inline-flex size-15 items-center justify-center text-ink outline-none [&>svg[data-ink=button]]:ll-drop-sticker transition-[translate] duration-(--ll-dur-press) active:translate-y-(--ll-press-sink) [&>svg:not([data-ink=button])]:size-7", className)}
      {...props}
    >
      {node}
      {children ?? <Icon name="plus" size={28} />}
    </button>
  )
}

export { AddButton }

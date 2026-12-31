"use client"

import * as React from "react"
import { Slot } from "radix-ui"

import { Paper } from "@/components/ui/paper"
import { useInk, useMergedRef } from "@/lib/ink/react"
import { cn } from "@/lib/utils"
import { tabBarItemRecipe } from "./ink"

/**
 * Phone navigation: a strip of card torn along its top edge, fixed to the bottom of the screen.
 * Three to five destinations. Use Sidebar from `md` up.
 */
function TabBar({ className, children, fixed = true, label = "Main", ...props }: Omit<React.ComponentProps<"nav">, "ref"> & { fixed?: boolean; label?: string }) {
  return (
    <Paper
      as="nav"
      aria-label={label}
      data-slot="tab-bar"
      stock="card"
      edge={{ top: "torn" }}
      size={[390, 68]}
      tilt={false}
      shadow="slip"
      className={cn("z-40 flex w-full items-stretch px-2 pt-2 pb-[max(0.375rem,env(safe-area-inset-bottom))]", fixed && "fixed inset-x-0 -bottom-2.5 pb-[calc(env(safe-area-inset-bottom)+1.1rem)]", className)}
      {...props}
    >
      {children}
    </Paper>
  )
}

function TabBarItem({ className, active, icon, badge, asChild, children, ref, ...props }: Omit<React.ComponentProps<"a">, "children"> & { active?: boolean; icon: React.ReactNode; badge?: React.ReactNode; asChild?: boolean; children: React.ReactNode }) {
  const { hostRef, hostProps, node } = useInk({ recipe: tabBarItemRecipe, params: {}, kind: "tab" })
  const Comp = asChild ? Slot.Root : "a"
  const label = asChild && React.isValidElement<{ children?: React.ReactNode }>(children) ? children.props.children : children
  const inner = (
    <>
      {node}
      <span className="relative flex h-7 items-center [&_svg]:size-[22px]">
        {icon}
        {badge ? <span className="absolute -end-3.5 -top-1.5">{badge}</span> : null}
      </span>
      <span className="text-[14px] leading-none">{label}</span>
    </>
  )
  return (
    <Comp
      data-slot="tab-bar-item"
      ref={useMergedRef<HTMLAnchorElement>(hostRef, ref)}
      {...hostProps}
      data-selected={active ? "true" : undefined}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative isolate flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center gap-1 font-hand text-ink-soft no-underline outline-none transition-[translate] duration-(--ll-dur-press) active:translate-y-(--ll-press-sink) data-selected:font-bold data-selected:text-ink forced-colors:data-selected:underline",
        className
      )}
      {...props}
    >
      {asChild && React.isValidElement(children) ? React.cloneElement(children, undefined, inner) : inner}
    </Comp>
  )
}

export { TabBar, TabBarItem }

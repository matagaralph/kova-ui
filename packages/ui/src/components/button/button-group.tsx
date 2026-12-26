import type { ComponentProps } from "react"
import { cn } from "../../lib/cn.js"
import s from "./button-group.module.css"

export type ButtonGroupProps = Omit<ComponentProps<"div">, "role">

/** Joins a few closely related buttons into one control, like a button and its menu trigger. */
export function ButtonGroup({ className, ...props }: ButtonGroupProps) {
  return (
    <div
      className={cn(s.ButtonGroup, className)}
      data-slot="button-group"
      {...props}
      role="group"
    />
  )
}

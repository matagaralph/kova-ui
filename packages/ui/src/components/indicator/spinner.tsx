import type { ComponentProps } from "react"
import { cn } from "../../lib/cn.js"
import { toCssVariables } from "../../lib/helpers.js"
import s from "./spinner.module.css"

export type SpinnerProps = {
  /** Classname applied to the spinner */
  className?: string
  /** Size of the spinner, in pixels
   * @default 1em
   */
  size?: number | string
  /** Stroke width of the spinner, in pixels
   * @default 2
   */
  strokeWidth?: number
} & Omit<ComponentProps<"div">, "children">

export const Spinner = ({ className, size, strokeWidth, style, ...restProps }: SpinnerProps) => {
  return (
    <div
      {...restProps}
      className={cn(s.Spinner, className)}
      data-slot="spinner"
      style={
        style ||
        toCssVariables({
          "indicator-size": size,
          "indicator-stroke": strokeWidth,
        })
      }
    />
  )
}

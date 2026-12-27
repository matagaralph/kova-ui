"use client"

import {
  AlertDialog as AlertDialogPrimitive,
  AlertDialogClose as AlertDialogClosePrimitive,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger as AlertDialogTriggerPrimitive,
} from "@ui-sdk/react/alert-dialog"
import {
  Dialog as DialogPrimitive,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  type DialogContentState,
  DialogDescription as DialogDescriptionPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
} from "@ui-sdk/react/dialog"
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  type RefObject,
  type UIEvent,
  use,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import { cn, mergeClassName } from "../../lib/cn.js"
import { X } from "../../lib/icons.js"
import { Button } from "../button/index.js"
import { AlertDialog, Dialog } from "../dialog/index.js"
import { Separator, type SeparatorProps } from "../separator/index.js"
import s from "./layer-dialog.module.css"

const dialogParts = {
  Trigger: DialogTriggerPrimitive,
  Backdrop: Dialog.Backdrop,
  Content: DialogContentPrimitive,
  Title: DialogTitlePrimitive,
  Description: DialogDescriptionPrimitive,
  Close: DialogClosePrimitive,
}

// ui-sdk's Dialog parts don't work under an AlertDialog root, so each part picks its primitive
const alertParts = {
  Trigger: AlertDialogTriggerPrimitive,
  Backdrop: AlertDialog.Backdrop,
  Content: AlertDialogContentPrimitive,
  Title: AlertDialogTitlePrimitive,
  Description: AlertDialogDescriptionPrimitive,
  Close: AlertDialogClosePrimitive,
} as unknown as typeof dialogParts

type RootContextValue = { alert: boolean; dismissible: boolean }

const RootContext = createContext<RootContextValue>({ alert: false, dismissible: true })

function useParts() {
  return use(RootContext).alert ? alertParts : dialogParts
}

type ContentContextValue = {
  presentation: "dialog" | "sheet"
  pending: boolean
  hasActions: boolean
  setHasActions: (hasActions: boolean) => void
  setScrolled: (scrolled: boolean) => void
  descriptionRef: RefObject<HTMLDivElement | null>
}

const ContentContext = createContext<ContentContextValue | null>(null)

export type LayerDialogProps = ComponentProps<typeof DialogPrimitive>

export function LayerDialog({
  presentation = "auto",
  dismissible = true,
  ...props
}: LayerDialogProps) {
  return (
    <RootContext value={{ alert: false, dismissible }}>
      <DialogPrimitive presentation={presentation} dismissible={dismissible} {...props} />
    </RootContext>
  )
}

export type LayerDialogAlertProps = ComponentProps<typeof AlertDialogPrimitive>

function LayerDialogAlert({ dismissible = true, ...props }: LayerDialogAlertProps) {
  return (
    <RootContext value={{ alert: true, dismissible }}>
      <AlertDialogPrimitive dismissible={dismissible} {...props} />
    </RootContext>
  )
}

export type LayerDialogTriggerProps = ComponentProps<typeof DialogTriggerPrimitive>

function LayerDialogTrigger(props: LayerDialogTriggerProps) {
  const { Trigger } = useParts()
  return <Trigger {...props} />
}

export type LayerDialogSize = "sm" | "md" | "lg" | "xl"

export type LayerDialogContentProps = Omit<
  ComponentProps<typeof DialogContentPrimitive>,
  "children"
> & {
  children?: ReactNode
  /**
   * The width on a wide screen: `sm` is 448px, `md` 576px, `lg` 672px and `xl` 768px. A sheet
   * always fills the width.
   * @default md
   */
  size?: LayerDialogSize
  /**
   * Where the dialog sits on a wide screen.
   * @default center
   */
  align?: "center" | "top"
}

function LayerDialogContent({
  className,
  children,
  size = "md",
  align = "center",
  ...props
}: LayerDialogContentProps) {
  const { Backdrop, Content } = useParts()
  const [scrolled, setScrolled] = useState(false)
  const [hasActions, setHasActions] = useState(false)
  const descriptionRef = useRef<HTMLDivElement>(null)

  return (
    <>
      <Backdrop />
      <Content
        className={mergeClassName(s.LayerDialogContent, className)}
        data-size={size}
        data-align={align}
        data-scrolled={scrolled ? "" : undefined}
        {...props}
      >
        {(state: DialogContentState) => (
          <ContentContext
            value={{
              presentation: state.presentation,
              pending: state.pending,
              hasActions,
              setHasActions,
              setScrolled,
              descriptionRef,
            }}
          >
            {state.presentation === "sheet" && <div aria-hidden className={s.LayerDialogHandle} />}
            {children}
          </ContentContext>
        )}
      </Content>
    </>
  )
}

export type LayerDialogHeaderProps = ComponentProps<"div"> & {
  /** Renders a close button beside the title. Defaults to `true` without `LayerDialog.Actions`. */
  closeButton?: boolean
  /**
   * The close button's accessible name.
   * @default Close
   */
  closeLabel?: string
}

function LayerDialogHeader({
  className,
  children,
  closeButton,
  closeLabel = "Close",
  ...props
}: LayerDialogHeaderProps) {
  const { Close } = useParts()
  const { dismissible } = use(RootContext)
  const content = use(ContentContext)
  const showCloseButton = closeButton ?? !content?.hasActions

  return (
    <div className={cn(s.LayerDialogHeader, className)} {...props}>
      <div className={s.LayerDialogHeading}>{children}</div>
      {showCloseButton && (
        <Close
          aria-label={closeLabel}
          render={
            <Button
              variant="ghost"
              size={content?.presentation === "sheet" ? "lg" : "sm"}
              uniform
              disabled={!dismissible || content?.pending}
              className={s.LayerDialogClose}
            />
          }
        >
          <X aria-hidden />
        </Close>
      )}
    </div>
  )
}

export type LayerDialogTitleProps = ComponentProps<typeof DialogTitlePrimitive>

function LayerDialogTitle({ className, ...props }: LayerDialogTitleProps) {
  const { Title } = useParts()
  return <Title className={mergeClassName(s.LayerDialogTitle, className)} {...props} />
}

export type LayerDialogDescriptionProps = ComponentProps<typeof DialogDescriptionPrimitive>

function LayerDialogDescription({ className, ...props }: LayerDialogDescriptionProps) {
  const { Description } = useParts()
  const content = use(ContentContext)

  return (
    <div ref={content?.descriptionRef} className={s.LayerDialogDescriptionFrame}>
      <Description className={mergeClassName(s.LayerDialogDescription, className)} {...props} />
    </div>
  )
}

export type LayerDialogBodyProps = ComponentProps<"div">

const COLLAPSE_SCROLL_TOP = 8
const COLLAPSE_MIN_OVERFLOW = 16

function LayerDialogBody({ className, onScroll, ...props }: LayerDialogBodyProps) {
  const content = use(ContentContext)

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    onScroll?.(event)
    if (!content) return
    const body = event.currentTarget
    if (body.scrollTop <= 0) {
      content.setScrolled(false)
      return
    }
    // Folding the description makes the body taller, so only fold it when enough overflow remains
    // afterwards, or the scroll position clamps back to the top and it unfolds again
    const descriptionHeight = content.descriptionRef.current?.scrollHeight ?? 0
    const overflow = body.scrollHeight - body.clientHeight
    if (
      body.scrollTop > COLLAPSE_SCROLL_TOP &&
      overflow > descriptionHeight + COLLAPSE_MIN_OVERFLOW
    ) {
      content.setScrolled(true)
    }
  }

  return <div className={cn(s.LayerDialogBody, className)} onScroll={handleScroll} {...props} />
}

export type LayerDialogSeparatorProps = SeparatorProps

function LayerDialogSeparator({ className, ...props }: LayerDialogSeparatorProps) {
  return <Separator className={mergeClassName(s.LayerDialogSeparator, className)} {...props} />
}

export type LayerDialogActionsProps = ComponentProps<"div"> & {
  /** The dismiss button's text. Defaults to "Close", or "Cancel" in `LayerDialog.Alert`. */
  dismissLabel?: string
}

function LayerDialogActions({
  className,
  children,
  dismissLabel,
  ...props
}: LayerDialogActionsProps) {
  const { Close } = useParts()
  const { alert, dismissible } = use(RootContext)
  const content = use(ContentContext)
  const setHasActions = content?.setHasActions

  useLayoutEffect(() => {
    if (!setHasActions) return
    setHasActions(true)
    return () => setHasActions(false)
  }, [setHasActions])

  return (
    <div className={cn(s.LayerDialogActions, className)} {...props}>
      <Close
        render={
          <Button
            variant={content?.presentation === "sheet" ? "secondary" : "ghost"}
            disabled={!dismissible || content?.pending}
          />
        }
      >
        {dismissLabel ?? (alert ? "Cancel" : "Close")}
      </Close>
      <div className={s.LayerDialogActionsEnd}>{children}</div>
    </div>
  )
}

export type LayerDialogCloseProps = ComponentProps<typeof DialogClosePrimitive>

function LayerDialogClose(props: LayerDialogCloseProps) {
  const { Close } = useParts()
  return <Close {...props} />
}

LayerDialog.Alert = LayerDialogAlert
LayerDialog.Trigger = LayerDialogTrigger
LayerDialog.Content = LayerDialogContent
LayerDialog.Header = LayerDialogHeader
LayerDialog.Title = LayerDialogTitle
LayerDialog.Description = LayerDialogDescription
LayerDialog.Body = LayerDialogBody
LayerDialog.Separator = LayerDialogSeparator
LayerDialog.Actions = LayerDialogActions
LayerDialog.Close = LayerDialogClose

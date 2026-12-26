import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { userEvent } from "@testing-library/user-event"
import { describe, expect, it, vi } from "vite-plus/test"
import { Button } from "../button/index.js"
import {
  LayerDialog,
  type LayerDialogContentProps,
  type LayerDialogHeaderProps,
  type LayerDialogProps,
} from "./index.js"

function Settings({
  actions = false,
  contentProps,
  headerProps,
  ...props
}: LayerDialogProps & {
  actions?: boolean
  contentProps?: Partial<LayerDialogContentProps>
  headerProps?: Partial<LayerDialogHeaderProps>
}) {
  return (
    <LayerDialog {...props}>
      <LayerDialog.Trigger render={<Button />}>Open settings</LayerDialog.Trigger>
      <LayerDialog.Content {...contentProps}>
        <LayerDialog.Header {...headerProps}>
          <LayerDialog.Title>Settings</LayerDialog.Title>
          <LayerDialog.Description>Change how the dictionary looks.</LayerDialog.Description>
        </LayerDialog.Header>
        <LayerDialog.Body>
          <p>Theme</p>
          <LayerDialog.Separator />
          <p>Language</p>
        </LayerDialog.Body>
        {actions && (
          <LayerDialog.Actions>
            <LayerDialog.Close value="save" render={<Button />}>
              Save
            </LayerDialog.Close>
          </LayerDialog.Actions>
        )}
      </LayerDialog.Content>
    </LayerDialog>
  )
}

const openDialog = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(screen.getByRole("button", { name: "Open settings" }))
  return screen.getByRole("dialog", { name: "Settings" })
}

describe("LayerDialog", () => {
  it("names and describes the dialog from its title and description", async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const dialog = await openDialog(user)
    expect(dialog).toHaveAccessibleDescription("Change how the dictionary looks.")
    expect(screen.getByRole("heading", { name: "Settings" })).toBeDefined()
    expect(screen.getByRole("separator")).toBeDefined()
  })

  it("writes its size and alignment as data attributes", async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Settings />)

    let dialog = await openDialog(user)
    expect(dialog).toHaveAttribute("data-size", "md")
    expect(dialog).toHaveAttribute("data-align", "center")
    unmount()

    render(<Settings contentProps={{ size: "xl", align: "top" }} />)
    dialog = await openDialog(user)
    expect(dialog).toHaveAttribute("data-size", "xl")
    expect(dialog).toHaveAttribute("data-align", "top")
  })

  it("shows a close button without actions, which closes it", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<Settings onOpenChange={onOpenChange} />)

    await openDialog(user)
    await user.click(screen.getByRole("button", { name: "Close" }))

    expect(onOpenChange).toHaveBeenLastCalledWith(false, expect.anything())
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })

  it("renames or hides the close button", async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Settings headerProps={{ closeLabel: "Dismiss settings" }} />)

    await openDialog(user)
    expect(screen.getByRole("button", { name: "Dismiss settings" })).toBeDefined()
    unmount()

    render(<Settings headerProps={{ closeButton: false }} />)
    await openDialog(user)
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull()
  })

  it("replaces the close button with a dismiss button and actions", async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    render(<Settings actions onOpenChange={onOpenChange} />)

    await openDialog(user)
    expect(screen.getAllByRole("button", { name: "Close" })).toHaveLength(1)

    await user.click(screen.getByRole("button", { name: "Save" }))

    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ returnValue: "save" }),
    )
  })

  it("reaches the actions from the keyboard and closes on Escape", async () => {
    const user = userEvent.setup()
    render(<Settings actions />)

    await openDialog(user)
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole("button", { name: "Save" })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus()

    await user.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  })

  it("disables its close and dismiss buttons when it isn't dismissible", async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Settings dismissible={false} />)

    await openDialog(user)
    expect(screen.getByRole("button", { name: "Close" })).toBeDisabled()
    unmount()

    render(<Settings actions dismissible={false} />)
    await openDialog(user)
    expect(screen.getByRole("button", { name: "Close" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Save" })).toBeEnabled()
  })

  it("collapses the description once the body scrolls, and opens it again at the top", async () => {
    const user = userEvent.setup()
    render(<Settings />)

    const dialog = await openDialog(user)
    const body = screen.getByText("Theme").parentElement as HTMLElement
    Object.defineProperties(body, {
      scrollHeight: { configurable: true, value: 1000 },
      clientHeight: { configurable: true, value: 200 },
    })

    body.scrollTop = 40
    fireEvent.scroll(body)
    expect(dialog).toHaveAttribute("data-scrolled", "")

    body.scrollTop = 0
    fireEvent.scroll(body)
    expect(dialog).not.toHaveAttribute("data-scrolled")
  })
})

describe("LayerDialog.Alert", () => {
  it("renders an alert dialog with a Cancel dismiss button", async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    render(
      <LayerDialog.Alert>
        <LayerDialog.Trigger render={<Button variant="destructive" />}>
          Delete entry
        </LayerDialog.Trigger>
        <LayerDialog.Content size="sm">
          <LayerDialog.Header>
            <LayerDialog.Title>Delete mhuri?</LayerDialog.Title>
            <LayerDialog.Description>This can't be undone.</LayerDialog.Description>
          </LayerDialog.Header>
          <LayerDialog.Actions>
            <LayerDialog.Close action={onDelete} render={<Button variant="destructive" />}>
              Delete
            </LayerDialog.Close>
          </LayerDialog.Actions>
        </LayerDialog.Content>
      </LayerDialog.Alert>,
    )

    await user.click(screen.getByRole("button", { name: "Delete entry" }))
    const dialog = screen.getByRole("alertdialog", { name: "Delete mhuri?" })
    expect(dialog).toHaveAccessibleDescription("This can't be undone.")
    expect(dialog).toHaveAttribute("data-size", "sm")
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull()
    expect(screen.getByRole("button", { name: "Cancel" })).toBeDefined()

    await user.click(screen.getByRole("button", { name: "Delete" }))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })
})

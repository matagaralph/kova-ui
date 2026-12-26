import { render, screen } from "@testing-library/react"
import { userEvent } from "@testing-library/user-event"
import { describe, expect, it, vi } from "vite-plus/test"
import { Menu } from "../menu/index.js"
import { Button, ButtonGroup } from "./index.js"

function SplitButton({ onAction }: { onAction?: (value: string) => void }) {
  return (
    <ButtonGroup aria-label="Deploy">
      <Button>Deploy</Button>
      <Menu onAction={onAction}>
        <Menu.Trigger aria-label="More deploy options" render={<Button uniform />}>
          v
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item value="staging">Deploy to staging</Menu.Item>
          <Menu.Item value="schedule">Schedule deploy</Menu.Item>
        </Menu.Content>
      </Menu>
    </ButtonGroup>
  )
}

describe("ButtonGroup", () => {
  it("renders a named group with its slot and class", () => {
    render(<SplitButton />)

    const group = screen.getByRole("group", { name: "Deploy" })
    expect(group).toHaveAttribute("data-slot", "button-group")
    expect(group.className).toMatch(/ButtonGroup/)
    expect(screen.getByRole("button", { name: "Deploy" }).parentElement).toBe(group)
  })

  it("keeps the group role when another is passed", () => {
    // @ts-expect-error role is left out of the props
    render(<ButtonGroup aria-label="Save" role="toolbar" />)

    expect(screen.getByRole("group", { name: "Save" })).toBeDefined()
  })

  it("merges className and passes div attributes through", () => {
    render(<ButtonGroup aria-label="Save" className="custom" id="save-group" />)

    const group = screen.getByRole("group", { name: "Save" })
    expect(group).toHaveClass("custom")
    expect(group).toHaveAttribute("id", "save-group")
  })

  it("tabs through its buttons and opens the menu from the keyboard", async () => {
    const user = userEvent.setup()
    const onAction = vi.fn()
    render(<SplitButton onAction={onAction} />)

    await user.tab()
    expect(screen.getByRole("button", { name: "Deploy" })).toHaveFocus()
    await user.tab()
    const trigger = screen.getByRole("button", { name: "More deploy options" })
    expect(trigger).toHaveFocus()

    await user.keyboard("{Enter}")
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    await user.click(screen.getByRole("menuitem", { name: "Schedule deploy" }))

    expect(onAction).toHaveBeenCalledWith("schedule", expect.anything())
  })
})

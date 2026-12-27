import { ChevronDown } from "@kova-ui/icons"
import { Button, ButtonGroup, Menu } from "kova-ui/components"
import { useState } from "react"

function Example() {
  const [action, setAction] = useState("none")

  return (
    <div className="flex items-center gap-3">
      <ButtonGroup aria-label="Publish">
        <Button onClick={() => setAction("publish")}>Publish</Button>
        <Menu onAction={setAction}>
          <Menu.Trigger aria-label="More publish options" render={<Button uniform />}>
            <ChevronDown aria-hidden />
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item value="draft">Save as draft</Menu.Item>
            <Menu.Item value="schedule">Schedule publish</Menu.Item>
            <Menu.Item value="review">Send for review</Menu.Item>
          </Menu.Content>
        </Menu>
      </ButtonGroup>
      <span className="text-sm text-kova-subtle">Last action: {action}</span>
    </div>
  )
}

export { Example }

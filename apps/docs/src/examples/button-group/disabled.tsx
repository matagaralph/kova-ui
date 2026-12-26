import { ChevronDown } from "@kova-ui/icons"
import { Button, ButtonGroup, Menu } from "kova-ui/components"

function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup aria-label="Publish">
        <Button disabled>Publish</Button>
        <Button aria-label="More publish options" uniform disabled>
          <ChevronDown aria-hidden />
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Publish">
        <Button>Publish</Button>
        <Menu>
          <Menu.Trigger aria-label="More publish options" render={<Button uniform disabled />}>
            <ChevronDown aria-hidden />
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item value="draft">Save as draft</Menu.Item>
          </Menu.Content>
        </Menu>
      </ButtonGroup>
    </div>
  )
}

export { Example }

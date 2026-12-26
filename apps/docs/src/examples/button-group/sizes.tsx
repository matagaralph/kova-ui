import { ChevronDown } from "@kova-ui/icons"
import { Button, ButtonGroup, Menu } from "kova-ui/components"

const sizes = ["sm", "md", "lg"] as const

function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {sizes.map((size) => (
        <ButtonGroup key={size} aria-label="Record">
          <Button size={size} variant="secondary">
            Record
          </Button>
          <Menu>
            <Menu.Trigger
              aria-label="More record options"
              render={<Button size={size} variant="secondary" uniform />}
            >
              <ChevronDown aria-hidden />
            </Menu.Trigger>
            <Menu.Content>
              <Menu.Item value="upload">Upload a recording</Menu.Item>
            </Menu.Content>
          </Menu>
        </ButtonGroup>
      ))}
    </div>
  )
}

export { Example }

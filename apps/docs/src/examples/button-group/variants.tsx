import { ChevronDown } from "@kova-ui/icons"
import { Button, ButtonGroup, type ButtonVariant, Menu } from "kova-ui/components"

const variants: ButtonVariant[] = ["secondary", "outline", "destructive"]

function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {variants.map((variant) => (
        <ButtonGroup key={variant} aria-label="Save">
          <Button variant={variant}>Save</Button>
          <Menu>
            <Menu.Trigger
              aria-label="More save options"
              render={<Button variant={variant} uniform />}
            >
              <ChevronDown aria-hidden />
            </Menu.Trigger>
            <Menu.Content>
              <Menu.Item value="copy">Save a copy</Menu.Item>
              <Menu.Item value="template">Save as template</Menu.Item>
            </Menu.Content>
          </Menu>
        </ButtonGroup>
      ))}
    </div>
  )
}

export { Example }

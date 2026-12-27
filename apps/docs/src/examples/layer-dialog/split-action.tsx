import { ChevronDown } from "@kova-ui/icons"
import { Button, ButtonGroup, LayerDialog, Menu } from "kova-ui/components"

function Example() {
  return (
    <LayerDialog>
      <LayerDialog.Trigger render={<Button variant="outline" />}>Publish story</LayerDialog.Trigger>
      <LayerDialog.Content>
        <LayerDialog.Header>
          <LayerDialog.Title>Publish story</LayerDialog.Title>
          <LayerDialog.Description>
            “Tsuro naGudo” goes live for every reader.
          </LayerDialog.Description>
        </LayerDialog.Header>
        <LayerDialog.Body>
          <p className="text-kova-subtle">You can unpublish it at any time.</p>
        </LayerDialog.Body>
        <LayerDialog.Actions>
          <ButtonGroup aria-label="Publish">
            <LayerDialog.Close value="publish" render={<Button />}>
              Publish
            </LayerDialog.Close>
            <Menu>
              <Menu.Trigger aria-label="More publish options" render={<Button uniform />}>
                <ChevronDown aria-hidden />
              </Menu.Trigger>
              <Menu.Content>
                <Menu.Item value="schedule">Schedule publish</Menu.Item>
                <Menu.Item value="draft">Save as draft</Menu.Item>
              </Menu.Content>
            </Menu>
          </ButtonGroup>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog>
  )
}

export { Example }

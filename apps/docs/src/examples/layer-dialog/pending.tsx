import { Button, Label, LayerDialog, Switch } from "kova-ui/components"

function Example() {
  return (
    <LayerDialog>
      <LayerDialog.Trigger render={<Button variant="outline" />}>Notifications</LayerDialog.Trigger>
      <LayerDialog.Content size="sm">
        <LayerDialog.Header>
          <LayerDialog.Title>Notifications</LayerDialog.Title>
          <LayerDialog.Description>
            Saving takes a moment, and can't be dismissed.
          </LayerDialog.Description>
        </LayerDialog.Header>
        <LayerDialog.Body>
          <Label>
            <Switch defaultChecked>
              <Switch.Thumb />
            </Switch>
            Email me the word of the day
          </Label>
        </LayerDialog.Body>
        <LayerDialog.Actions>
          <LayerDialog.Close
            value="save"
            action={() => new Promise((resolve) => setTimeout(resolve, 1500))}
            render={<Button />}
          >
            Save
          </LayerDialog.Close>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog>
  )
}

export { Example }

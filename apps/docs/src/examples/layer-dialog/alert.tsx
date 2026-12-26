import { Button, Field, Input, LayerDialog } from "kova-ui/components"
import { useState } from "react"

const name = "proverbs"

function Example() {
  const [confirmation, setConfirmation] = useState("")

  return (
    <LayerDialog.Alert onOpenChange={(open) => open && setConfirmation("")}>
      <LayerDialog.Trigger render={<Button variant="secondary-destructive" />}>
        Delete collection
      </LayerDialog.Trigger>
      <LayerDialog.Content size="sm">
        <LayerDialog.Header>
          <LayerDialog.Title>Delete collection?</LayerDialog.Title>
          <LayerDialog.Description>
            This deletes <strong>{name}</strong> and its 48 entries. It can't be undone.
          </LayerDialog.Description>
        </LayerDialog.Header>
        <LayerDialog.Body>
          <Field>
            <Field.Label>Type {name} to confirm</Field.Label>
            <Input value={confirmation} onValueChange={setConfirmation} autoComplete="off" />
          </Field>
        </LayerDialog.Body>
        <LayerDialog.Actions>
          <LayerDialog.Close
            value="delete"
            disabled={confirmation !== name}
            render={<Button variant="destructive" />}
          >
            Delete
          </LayerDialog.Close>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog.Alert>
  )
}

export { Example }

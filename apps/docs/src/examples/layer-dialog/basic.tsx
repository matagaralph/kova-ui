import { Button, Field, Input, LayerDialog } from "kova-ui/components"
import { useState } from "react"

function Example() {
  const [name, setName] = useState("Proverbs")

  return (
    <LayerDialog>
      <LayerDialog.Trigger render={<Button variant="outline" />}>
        Rename collection
      </LayerDialog.Trigger>
      <LayerDialog.Content>
        <LayerDialog.Header>
          <LayerDialog.Title>Rename collection</LayerDialog.Title>
          <LayerDialog.Description>
            The new name shows everywhere the collection is shared.
          </LayerDialog.Description>
        </LayerDialog.Header>
        <LayerDialog.Body>
          <Field>
            <Field.Label>Name</Field.Label>
            <Input value={name} onValueChange={setName} />
          </Field>
        </LayerDialog.Body>
        <LayerDialog.Actions>
          <LayerDialog.Close value="rename" disabled={!name.trim()} render={<Button />}>
            Rename
          </LayerDialog.Close>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog>
  )
}

export { Example }

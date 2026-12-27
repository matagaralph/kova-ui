import { Button, LayerDialog } from "kova-ui/components"

function Example() {
  return (
    <LayerDialog>
      <LayerDialog.Trigger render={<Button variant="outline" />}>Review entry</LayerDialog.Trigger>
      <LayerDialog.Content>
        <LayerDialog.Header>
          <LayerDialog.Title>Review mhuri</LayerDialog.Title>
          <LayerDialog.Description>Check the entry before it's published.</LayerDialog.Description>
        </LayerDialog.Header>
        <LayerDialog.Body>
          <p>
            <strong>Meaning:</strong> family, household.
          </p>
          <LayerDialog.Separator />
          <p className="text-kova-subtle">
            Example: Mhuri yangu inogara kuHarare. My family lives in Harare.
          </p>
        </LayerDialog.Body>
        <LayerDialog.Actions>
          <LayerDialog.Close value="publish" render={<Button />}>
            Publish
          </LayerDialog.Close>
        </LayerDialog.Actions>
      </LayerDialog.Content>
    </LayerDialog>
  )
}

export { Example }

import { Button, Field, Input, LayerDialog } from "kova-ui/components"
import { useId, useState } from "react"

function Example() {
  const formId = useId()
  const [open, setOpen] = useState(false)
  const [added, setAdded] = useState<string | null>(null)

  return (
    <div className="flex items-center gap-3">
      <LayerDialog open={open} onOpenChange={setOpen}>
        <LayerDialog.Trigger render={<Button variant="outline" />}>Add a word</LayerDialog.Trigger>
        <LayerDialog.Content>
          <LayerDialog.Header>
            <LayerDialog.Title>Add a word</LayerDialog.Title>
            <LayerDialog.Description>Suggest a word for the dictionary.</LayerDialog.Description>
          </LayerDialog.Header>
          <LayerDialog.Body>
            <form
              id={formId}
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                setAdded(String(new FormData(event.currentTarget).get("word")))
                setOpen(false)
              }}
            >
              <Field>
                <Field.Label>Word</Field.Label>
                <Input name="word" required placeholder="mhuri" />
              </Field>
              <Field>
                <Field.Label>Meaning</Field.Label>
                <Input name="meaning" required placeholder="family" />
              </Field>
            </form>
          </LayerDialog.Body>
          <LayerDialog.Actions dismissLabel="Cancel">
            <Button type="submit" form={formId}>
              Add word
            </Button>
          </LayerDialog.Actions>
        </LayerDialog.Content>
      </LayerDialog>
      {added && <span className="text-sm text-kova-subtle">Added “{added}”</span>}
    </div>
  )
}

export { Example }

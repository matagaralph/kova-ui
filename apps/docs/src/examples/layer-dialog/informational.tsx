import { Button, LayerDialog } from "kova-ui/components"

const shortcuts = [
  ["Search the dictionary", "/"],
  ["Play the pronunciation", "P"],
  ["Save the entry", "S"],
  ["Next entry", "J"],
  ["Previous entry", "K"],
  ["Open the word of the day", "D"],
  ["Switch to English", "E"],
  ["Switch to Shona", "N"],
  ["Copy the definition", "C"],
  ["Show these shortcuts", "?"],
  ["Close a dialog", "Esc"],
  ["Go to your collections", "G then C"],
]

function Example() {
  return (
    <LayerDialog>
      <LayerDialog.Trigger render={<Button variant="outline" />}>
        Keyboard shortcuts
      </LayerDialog.Trigger>
      <LayerDialog.Content size="sm">
        <LayerDialog.Header>
          <LayerDialog.Title>Keyboard shortcuts</LayerDialog.Title>
          <LayerDialog.Description>
            Move around the dictionary without leaving the keyboard. Scroll the list to see the
            description fold away.
          </LayerDialog.Description>
        </LayerDialog.Header>
        <LayerDialog.Body className="max-h-64">
          <dl className="flex flex-col gap-3">
            {shortcuts.map(([action, keys]) => (
              <div key={action} className="flex items-center justify-between gap-4">
                <dt>{action}</dt>
                <dd className="text-kova-subtle">{keys}</dd>
              </div>
            ))}
          </dl>
        </LayerDialog.Body>
      </LayerDialog.Content>
    </LayerDialog>
  )
}

export { Example }

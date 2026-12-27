import { Button, LayerDialog, type LayerDialogSize } from "kova-ui/components"

const sizes: LayerDialogSize[] = ["sm", "md", "lg", "xl"]

function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) => (
        <LayerDialog key={size}>
          <LayerDialog.Trigger render={<Button variant="outline" />}>{size}</LayerDialog.Trigger>
          <LayerDialog.Content size={size} align={size === "xl" ? "top" : "center"}>
            <LayerDialog.Header>
              <LayerDialog.Title>Size {size}</LayerDialog.Title>
              <LayerDialog.Description>
                {size === "xl" ? "Aligned to the top of the screen." : "Centered on the screen."}
              </LayerDialog.Description>
            </LayerDialog.Header>
            <LayerDialog.Body>
              <p className="text-kova-subtle">A sheet on a phone always fills the width.</p>
            </LayerDialog.Body>
          </LayerDialog.Content>
        </LayerDialog>
      ))}
    </div>
  )
}

export { Example }

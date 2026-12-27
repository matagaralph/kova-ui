import { AnimateLayout, Button } from "kova-ui/components"
import { useState } from "react"

function Example() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex w-80 flex-col">
      <Button variant="outline" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? "Hide filters" : "Show filters"}
      </Button>
      <AnimateLayout transitionClassName="pt-3">
        {open && (
          <div
            key="filters"
            className="rounded-lg border border-kova-line p-4 text-sm text-kova-subtle"
          >
            Dialect, part of speech and status filters go here.
          </div>
        )}
      </AnimateLayout>
      <p className="mt-3 text-sm">Content below moves with the panel.</p>
    </div>
  )
}

export { Example }

import { Separator } from "kova-ui/components"

function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-sm">
      <div className="flex flex-col gap-0.5">
        <h3 className="m-0 text-sm font-semibold">Rudo Mapfumo</h3>
        <p className="m-0 text-kova-subtle">rudo.mapfumo@example.com</p>
      </div>
      <Separator />
      <p className="m-0">Reviews Karanga entries and records pronunciations for the dictionary.</p>
    </div>
  )
}

export { Example }

import { Globe, Search } from "@kova-ui/icons"
import { Field, Input } from "kova-ui/components"

function Example() {
  return (
    <div className="flex w-80 flex-col gap-4">
      <Input.Group>
        <Search className="fill-(--text-color-kova-subtle)" />
        <Input
          type="search"
          aria-label="Search the dictionary"
          placeholder="Search the dictionary"
        />
        <Input.Clear aria-label="Clear search" />
      </Input.Group>
      <Field name="website">
        <Field.Label>Website</Field.Label>
        <Input.Group variant="soft">
          <Globe className="fill-(--text-color-kova-subtle)" />
          <span className="text-kova-subtle">https://</span>
          <Input placeholder="example.com" />
        </Input.Group>
      </Field>
    </div>
  )
}

export { Example }

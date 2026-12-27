import { Button } from "kova-ui/components"

const sizes = ["sm", "md", "lg", "xl"] as const

function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) => (
        <Button key={size} size={size} variant="secondary">
          {size}
        </Button>
      ))}
    </div>
  )
}

export { Example }

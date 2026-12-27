import { Input } from "kova-ui/components"

const sizes = ["sm", "md", "lg", "xl"] as const

function Example() {
  return (
    <div className="flex w-72 flex-col gap-2">
      {sizes.map((size) => (
        <Input key={size} size={size} aria-label={`Size ${size}`} placeholder={`Size ${size}`} />
      ))}
    </div>
  )
}

export { Example }

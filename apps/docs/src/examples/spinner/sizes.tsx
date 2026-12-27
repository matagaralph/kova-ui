import { Spinner } from "kova-ui/components"

function Example() {
  return (
    <div className="flex items-center gap-6">
      <span className="text-sm">
        <Spinner />
      </span>
      <Spinner size={24} />
      <Spinner size={32} strokeWidth={3} />
      <Spinner size={40} strokeWidth={4} />
    </div>
  )
}

export { Example }

import { Spinner } from "kova-ui/components"

function Example() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size={24} className="[--indicator-rotate-duration:0.5s]" />
      <Spinner size={24} />
      <Spinner size={24} className="[--indicator-rotate-duration:3s]" />
    </div>
  )
}

export { Example }

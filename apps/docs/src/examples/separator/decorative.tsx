import { Button, Separator } from "kova-ui/components"

function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Button block>Sign in with passkey</Button>
      <div className="flex items-center gap-3 text-sm text-kova-subtle">
        <Separator decorative className="flex-1" />
        <span>or</span>
        <Separator decorative className="flex-1" />
      </div>
      <Button variant="outline" block>
        Email me a link
      </Button>
    </div>
  )
}

export { Example }

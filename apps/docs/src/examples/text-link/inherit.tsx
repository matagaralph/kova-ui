import { TextLink } from "kova-ui/components"

function Example() {
  return (
    <p className="text-sm text-kova-subtle">
      By signing in you agree to the{" "}
      <TextLink href="#terms" className="text-inherit">
        terms of use
      </TextLink>
      .
    </p>
  )
}

export { Example }

import { CircularProgress } from "kova-ui/components"

function Example() {
  return (
    <CircularProgress
      aria-label="Syncing bookmarks"
      value={70}
      trackColor="var(--color-kova-interact)"
      trackActiveColor="var(--text-color-kova-default)"
    />
  )
}

export { Example }

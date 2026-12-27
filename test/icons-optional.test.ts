import { globSync, readFileSync } from "node:fs"
import { expect, test } from "vite-plus/test"

test("kova-ui doesn't import @kova-ui/icons outside tests", () => {
  const files = globSync("packages/ui/src/**/*.{ts,tsx}").filter((file) => !file.includes(".test."))
  expect(files.length).toBeGreaterThan(0)
  const importing = files.filter((file) =>
    /(from|import)\s*\(?\s*"@kova-ui\/icons/.test(readFileSync(file, "utf8")),
  )
  expect(importing).toEqual([])
})

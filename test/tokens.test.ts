import { globSync, readFileSync } from "node:fs"
import path from "node:path"

import { expect, test } from "vite-plus/test"

import { readTokens } from "./utils/tokens.js"

const ROOT = path.resolve(import.meta.dirname, "..")
const tokens = readTokens()

test("Kova has at most 60 tokens, typography aside", () => {
  expect(tokens.size).toBeLessThanOrEqual(60)
})

test("every Kova token a stylesheet or component reads is defined", () => {
  const files = globSync("{packages/*/src,apps/docs/{src,content}}/**/*.{css,ts,tsx,mdx}", {
    cwd: ROOT,
  })
  expect(files.length).toBeGreaterThan(100)
  for (const file of files) {
    const source = readFileSync(path.join(ROOT, file), "utf8")
    for (const [name] of source.matchAll(/--(?:text-color|color|ease)-kova-[\w-]*\w/g)) {
      expect.soft(tokens.has(name), `${name} in ${file}`).toBe(true)
    }
  }
})

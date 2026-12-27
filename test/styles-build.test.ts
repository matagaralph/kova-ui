// @vitest-environment node
import { readFile } from "node:fs/promises"
import { createRequire } from "node:module"
import path from "node:path"

import postcss from "postcss"
import { compile } from "tailwindcss"
import { describe, expect, test } from "vite-plus/test"

// @ts-expect-error -- the shared PostCSS config is plain JavaScript
import { platformUIRequiredPlugins } from "../postcss.config.mjs"
import { readTokens } from "./utils/tokens.js"

const STYLES_DIR = path.resolve(import.meta.dirname, "../packages/ui/src/styles")
const TAILWIND_DIR = path.dirname(
  createRequire(import.meta.url).resolve("tailwindcss/package.json"),
)

/** Each stylesheet as `scripts/build-css.mjs` writes it to `dist` */
async function buildStylesheet(file: string) {
  const from = path.join(STYLES_DIR, file)
  const source = await readFile(from, "utf8")
  if (file === "index.css") return source
  const result = await postcss(platformUIRequiredPlugins({ tailwind: false })).process(source, {
    from,
    map: false,
  })
  return result.css
}

/** Compiles `@import "kova-ui/css"` against the built stylesheets, as a consuming app does */
async function compileApp(candidates: string[]) {
  const compiler = await compile('@import "tailwindcss"; @import "kova-ui/css";', {
    base: STYLES_DIR,
    async loadStylesheet(id, base) {
      if (id === "tailwindcss") {
        const file = path.join(TAILWIND_DIR, "index.css")
        return { path: file, base: TAILWIND_DIR, content: await readFile(file, "utf8") }
      }
      if (id.startsWith("./") && base === TAILWIND_DIR) {
        const file = path.join(TAILWIND_DIR, id)
        return { path: file, base, content: await readFile(file, "utf8") }
      }
      const name = id === "kova-ui/css" ? "index.css" : `${path.basename(id, ".css")}.css`
      return {
        path: path.join(STYLES_DIR, name),
        base: STYLES_DIR,
        content: await buildStylesheet(name),
      }
    },
  })
  return compiler.build(candidates)
}

describe("built styles", () => {
  test("keep Tailwind's directives for the consuming app to compile", async () => {
    const typography = await buildStylesheet("typography.css")
    expect(typography).toContain("@theme {")
    expect(typography).toMatch(/@utility heading-lg\b/)

    const tokens = await buildStylesheet("tokens.css")
    expect(tokens).toContain("@theme static {")
    expect(tokens).toMatch(/--color-kova-base: light-dark\(/)
  })

  test("generate Kova's utilities, variants and breakpoints in an app", async () => {
    const css = await compileApp([
      "text-kova-subtle",
      "bg-kova-base",
      "border-kova-line",
      "heading-lg",
      "ease-kova-enter",
      "dark:text-kova-subtle",
      "light:bg-kova-base",
      "xs:flex",
      "sm:flex",
      "md:flex",
    ])

    expect(css).toContain(".text-kova-subtle {")
    expect(css).toContain(".bg-kova-base {")
    expect(css).toContain(".border-kova-line {")
    expect(css).toContain(".heading-lg {")
    expect(css).toContain(".ease-kova-enter {")
    expect(css).toContain(".dark\\:text-kova-subtle:where(")
    expect(css).toContain(".light\\:bg-kova-base:where(")

    // Narrowest first, so a wider breakpoint wins
    const order = ["23.75rem", "36rem", "48rem"].map((width) =>
      css.indexOf(`@media (width >= ${width})`),
    )
    expect(order.every((index) => index > 0)).toBe(true)
    expect(order).toEqual(order.toSorted((a, b) => a - b))
  })

  test("ship every token, even ones the app's own CSS never uses", async () => {
    const css = await compileApp([])
    for (const name of readTokens().keys()) expect.soft(css).toContain(`${name}:`)
  })
})

test("nested themes work out every light-dark() token again", async () => {
  const css = await compileApp([])
  const scope = /:where\(\[data-theme\]\) \{\s*(--(?:text-)?color-kova[^}]*)\}/.exec(css)?.[1]
  expect(scope).toBeDefined()
  for (const [name, value] of readTokens()) {
    if (value.includes("light-dark(")) expect.soft(scope).toContain(`${name}:`)
  }
})

describe("CSS functions", () => {
  const run = async (value: string) => {
    const result = await postcss(platformUIRequiredPlugins({ tailwind: false })).process(
      `a { --x: ${value} }`,
      { from: undefined },
    )
    return result.css
  }

  test("carry Tailwind's defaults, for apps whose CSS doesn't emit them", async () => {
    expect(await run("spacing(2)")).toContain("calc(var(--spacing, 0.25rem) * 2)")
    expect(await run("radius(md)")).toContain("var(--radius-md, 0.375rem)")
    expect(await run("radius(2xl)")).toContain("var(--radius-2xl, 1rem)")
    await expect(run("radius(huge)")).rejects.toThrow("not a radius step")
  })

  test("nest inside a component variable's default", async () => {
    expect(await run("var(--a, alpha(var(--b, var(--c)), 7%))")).toContain(
      "var(--a, color-mix(in oklab, var(--b, var(--c)) 7%, transparent))",
    )
    expect(await run("var(--a, text-on(var(--b)))")).toContain("var(--a, oklch(from var(--b) calc(")
  })
})

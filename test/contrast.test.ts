import { describe, expect, test } from "vite-plus/test"

import { contrast, over, readTokens, resolveColor, type Mode } from "./utils/tokens.js"

const tokens = readTokens()
const MODES: Mode[] = ["light", "dark"]
const SURFACES = ["--color-kova-base", "--color-kova-elevated"]
const STATUSES = ["info", "success", "warning", "danger"]
const WHITE = "oklch(100% 0 0deg)"
const BLACK = "oklch(0% 0 0deg)"

function color(value: string, mode: Mode) {
  const resolved = resolveColor(tokens, value.startsWith("--") ? `var(${value})` : value, mode)
  if (!resolved) throw new Error(`${value} doesn't resolve to a color in ${mode} mode`)
  return resolved
}

/** The contrast of text on a fill, which may be translucent, laid over a surface */
function ratio(text: string, background: string, mode: Mode, surface: string) {
  return contrast(color(text, mode), over(color(background, mode), color(surface, mode)))
}

const textPairs: [text: string, background: string][] = [
  ...["default", "strong", "subtle", "link", ...STATUSES].map((name): [string, string] => [
    `--text-color-kova-${name}`,
    "surface",
  ]),
  ...STATUSES.map((name): [string, string] => [
    `--text-color-kova-${name}`,
    `--color-kova-${name}-tint`,
  ]),
  ["--text-color-kova-badge-orange-subtle", "--color-kova-banner-warning"],
  ["--text-color-kova-badge-neutral-subtle", "--color-kova-badge-secondary"],
  ...["brand", "brand-hover", "badge-red", "badge-green", "badge-purple", "badge-blue"].map(
    (name): [string, string] => [WHITE, `--color-kova-${name}`],
  ),
  [WHITE, "--color-kova-badge-neutral"],
  [BLACK, "--color-kova-warning"],
  [BLACK, "--color-kova-badge-orange"],
]

/** Light mode pairs the palette leaves under 4.5:1. They may improve, but not get worse */
const KNOWN_LOW: Record<string, number> = {
  "--text-color-kova-subtle on surface": 4.4,
  "--text-color-kova-warning on surface": 3.9,
  "--text-color-kova-warning on --color-kova-warning-tint": 3.8,
  [`${WHITE} on --color-kova-badge-green`]: 3.6,
}

describe.each(MODES)("%s mode", (mode) => {
  test.each(SURFACES)("text meets 4.5:1 on %s", (surface) => {
    for (const [text, background] of textPairs) {
      const pair = `${text} on ${background}`
      const minimum = (mode === "light" && KNOWN_LOW[pair]) || 4.5
      const fill = background === "surface" ? surface : background
      expect.soft(ratio(text, fill, mode, surface), pair).toBeGreaterThanOrEqual(minimum)
    }
  })

  test("focus rings meet 3:1 against every surface", () => {
    for (const ring of ["--color-kova-brand", "--color-kova-danger"]) {
      for (const surface of SURFACES) {
        expect
          .soft(ratio(ring, surface, mode, surface), `${ring} on ${surface}`)
          .toBeGreaterThanOrEqual(3)
      }
    }
  })
})

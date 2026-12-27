/// <reference path="../global.ts" preserve="true" />
import { useMediaQuery } from "../lib/usehooks-ts/index.js"

export const cache = new Map<string, number>()
let rootStyles: CSSStyleDeclaration | null = null

// Mirrors postcss.config.mjs and Tailwind's defaults
const FALLBACK_BREAKPOINTS: Record<Kova.Breakpoint, number> = {
  "xs": 380,
  "sm": 576,
  "md": 768,
  "lg": 1024,
  "xl": 1280,
  "2xl": 1536,
} as const

const resolveBreakpoint = (bp: Kova.Breakpoint): number => {
  if (!cache.has(bp)) {
    rootStyles ||= getComputedStyle(document.documentElement)

    const declared = rootStyles.getPropertyValue(`--breakpoint-${bp}`).trim()
    // A media query's rem is always the browser's initial font size, not the root element's
    const value = parseFloat(declared) * (declared.endsWith("rem") ? 16 : 1)

    // Tailwind only emits the breakpoints an app's CSS reads, so most come from the map
    if (!value) {
      const validBp = bp in FALLBACK_BREAKPOINTS ? bp : "lg"
      // Return early and don't cache fallbacks in case CSS variables load later
      return FALLBACK_BREAKPOINTS[validBp]
    }

    cache.set(bp, value)
  }

  return cache.get(bp)!
}

export const useBreakpoint = (bp: Kova.Breakpoint): boolean =>
  useMediaQuery(`(min-width: ${resolveBreakpoint(bp)}px)`)

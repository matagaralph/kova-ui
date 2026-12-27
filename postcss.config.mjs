import tailwindcss from "@tailwindcss/postcss"
import autoprefixer from "autoprefixer"
import postcssNested from "postcss-nested"

import platformUIFunctions from "./postcss/functions.mjs"
import platformUIMixins from "./postcss/mixins.mjs"
import themeScopes from "./postcss/theme-scopes.mjs"
import wrapModulesInLayer from "./postcss/wrap-modules-in-layer.mjs"

/**
 * @typedef {import('postcss').Plugin | import('postcss').Processor} PostcssPlugin
 * @typedef {{ breakpoints: Record<string, number>, tailwind: boolean }} Config
 */

/** @type {Config} */
const DEFAULT_CONFIG = {
  breakpoints: {
    "xs": 380,
    "sm": 576,
    "md": 768,
    "lg": 1024,
    "xl": 1280,
    "2xl": 1536,
  },
  tailwind: true,
}

/** @type {(config?: Partial<Config>) => PostcssPlugin[]} */
export function platformUIRequiredPlugins(config = {}) {
  const { breakpoints, tailwind } = {
    ...DEFAULT_CONFIG,
    ...config,
    breakpoints: {
      ...DEFAULT_CONFIG.breakpoints,
      ...config.breakpoints,
    },
  }

  return [
    themeScopes(), // Must run before tailwindcss
    // The package build leaves Tailwind out: `@theme`, `@utility` and `@custom-variant` ship as
    // source, for the consuming app's Tailwind to compile
    ...(tailwind ? [tailwindcss()] : []),
    platformUIFunctions(),
    platformUIMixins({ breakpoints }),
    postcssNested(),
    autoprefixer(),
    wrapModulesInLayer(),
  ]
}

export default {
  plugins: platformUIRequiredPlugins({}),
}

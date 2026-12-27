import postcssFunctions from "postcss-functions"

/** Tailwind's radius scale */
const RADII = {
  "xs": "0.125rem",
  "sm": "0.25rem",
  "md": "0.375rem",
  "lg": "0.5rem",
  "xl": "0.75rem",
  "2xl": "1rem",
  "3xl": "1.5rem",
  "4xl": "2rem",
}

/** @type {import('postcss').PluginCreator} */
export default function platformUIFunctions() {
  return {
    ...postcssFunctions({
      functions: {
        "alpha": (value, amount) => {
          const formattedAmount = amount.includes("%")
            ? amount
            : amount.startsWith(".") || amount.startsWith("0.")
              ? `${parseFloat(amount) * 100}%`
              : `${amount}%`
          return `color-mix(in oklab, ${value} ${formattedAmount}, transparent)`
        },
        // Tailwind only emits the theme variables an app's own CSS uses, so these carry its defaults
        "spacing": (value) => `calc(var(--spacing, 0.25rem) * ${value})`,
        "radius": (step) => {
          if (!(step in RADII)) throw new Error(`"${step}" is not a radius step`)
          return `var(--radius-${step}, ${RADII[step]})`
        },
        // Near-black on light colors and white on dark ones. Both clear 4.5:1 on either side of
        // oklch lightness 0.6, where white and near-black text contrast about equally
        "text-on": (color) =>
          `oklch(from ${color} calc(0.145 + 0.855 * clamp(0, (0.6 - l) * 1000, 1)) 0 0)`,
      },
    }),
    postcssPlugin: "kova-ui/components/postcss-functions",
  }
}

platformUIFunctions.postcss = true

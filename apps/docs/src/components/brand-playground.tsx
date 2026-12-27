import { Button, Checkbox, Label, Switch, TextLink } from "kova-ui/components"
import { useTheme } from "kova-ui/theme"
import { type CSSProperties, useId, useState } from "react"

import { hexToOklch } from "../lib/oklch.js"
import { CopyButton } from "./copy-button.js"

type Brand = {
  brand: string
  hover: string
  link: string
}

const PRESETS: { name: string; brand: Brand | null }[] = [
  { name: "Kova", brand: null },
  { name: "Blue", brand: { brand: "#0169cc", hover: "#0157a8", link: "#0169cc" } },
  { name: "Green", brand: { brand: "#008635", hover: "#006c2a", link: "#008635" } },
  { name: "Purple", brand: { brand: "#8046d9", hover: "#6b3ab4", link: "#6b3ab4" } },
  { name: "Pink", brand: { brand: "#e04c91", hover: "#ba437a", link: "#ba437a" } },
  { name: "Yellow", brand: { brand: "#ffc300", hover: "#e0ac00", link: "#916f00" } },
]

const FIELDS: { key: keyof Brand; variable: string; label: string }[] = [
  { key: "brand", variable: "--color-kova-brand", label: "Brand" },
  { key: "hover", variable: "--color-kova-brand-hover", label: "Brand, hovered" },
  { key: "link", variable: "--text-color-kova-link", label: "Link" },
]

/** Kova's own light colors, as the hex a color input needs */
const DEFAULT_BRAND: Brand = { brand: "#086ff5", hover: "#1447e6", link: "#193cb8" }

function toCss(brand: Brand | null) {
  if (!brand) return "/* Kova's defaults: set nothing */"
  return `:root,\n[data-theme] {\n${FIELDS.map((field) => `  ${field.variable}: ${hexToOklch(brand[field.key])};`).join("\n")}\n}`
}

/** Pick brand colors and see Kova components pick them up */
export default function BrandPlayground() {
  const { resolvedTheme } = useTheme()
  const [brand, setBrand] = useState<Brand | null>(PRESETS[1]?.brand ?? null)
  const id = useId()
  const css = toCss(brand)

  const style = Object.fromEntries(
    brand ? FIELDS.map((field) => [field.variable, brand[field.key]]) : [],
  ) as CSSProperties

  return (
    <div className="docs-playground">
      <div className="docs-playground-controls">
        <fieldset>
          <legend className="text-sm font-medium">Presets</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                className="docs-chip"
                aria-pressed={brand === preset.brand}
                onClick={() => setBrand(preset.brand)}
              >
                <span
                  aria-hidden="true"
                  className="docs-chip-swatch"
                  style={{ background: preset.brand?.brand ?? "var(--color-kova-brand)" }}
                />
                {preset.name}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid grid-cols-2 gap-3">
          {FIELDS.map((field) => (
            <div key={field.key} className="flex flex-col gap-1.5">
              <label htmlFor={`${id}-${field.key}`} className="text-sm font-medium">
                {field.label}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id={`${id}-${field.key}`}
                  type="color"
                  className="docs-color-input"
                  value={(brand ?? DEFAULT_BRAND)[field.key]}
                  onChange={(event) =>
                    setBrand((current) => ({
                      ...(current ?? DEFAULT_BRAND),
                      [field.key]: event.target.value,
                    }))
                  }
                />
                <code className="text-xs text-fd-muted-foreground">{field.variable}</code>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="docs-playground-canvas"
        data-theme={resolvedTheme}
        style={style}
        aria-label="Kova components with the selected brand"
        role="group"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button>Save changes</Button>
          <Button variant="secondary">Soft</Button>
          <Button variant="outline">Tab to me</Button>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Label>
            <Switch defaultChecked>
              <Switch.Thumb />
            </Switch>
            Notifications
          </Label>
          <Label>
            <Checkbox defaultChecked>
              <Checkbox.Indicator />
            </Checkbox>
            Remember me
          </Label>
        </div>
        <p className="text-sm text-kova-subtle">
          Read the{" "}
          <TextLink href="#theming-with-css-variables" primary>
            brand guide
          </TextLink>{" "}
          before you ship.
        </p>
      </div>

      <div className="docs-playground-output">
        <pre>
          <code>{css}</code>
        </pre>
        <CopyButton value={css} label="the CSS" className="docs-button docs-button-small">
          Copy CSS
        </CopyButton>
      </div>
    </div>
  )
}

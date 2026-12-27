/**
 * Repeats every `light-dark()` token of `@theme` on `[data-theme]`, so a nested theme works it out
 * again. Browsers do that on their own, but Lightning CSS, which Vite minifies with, compiles
 * `light-dark()` to variables that compute once on `:root`. Must run before tailwindcss.
 *
 * @type {import('postcss').PluginCreator<void>}
 */
export default function themeScopes() {
  return {
    postcssPlugin: "kova-ui/components/theme-scopes",
    Once(root, { AtRule, Rule }) {
      root.walkAtRules("theme", (theme) => {
        const themed = (theme.nodes ?? []).filter(
          (node) => node.type === "decl" && node.value.includes("light-dark("),
        )
        if (themed.length === 0) return
        const scope = new Rule({ selector: ":where([data-theme])" })
        scope.append(themed.map((node) => node.clone()))
        theme.after(new AtRule({ name: "layer", params: "theme", nodes: [scope] }))
      })
    },
  }
}

themeScopes.postcss = true

import {
  Blend,
  BookOpen,
  Cube,
  DarkMode,
  DownloadSimple,
  FileCode,
  Grid,
  Hexagons,
  Mobile,
  Palette,
  PlayCircleFilled,
  Sliders,
  Sparkles,
  Stack,
  Text,
} from "@kova-ui/icons"

// Listed one by one, so the site doesn't ship the whole icon set to look them up by name
const icons = {
  Blend,
  BookOpen,
  Cube,
  DarkMode,
  DownloadSimple,
  FileCode,
  Grid,
  Hexagons,
  Mobile,
  Palette,
  PlayCircleFilled,
  Sliders,
  Sparkles,
  Stack,
  Text,
}

/** Renders the `icon` of a page's frontmatter, or of a `---[Icon]Section---` in `meta.json` */
export function navIcon(name: string | undefined) {
  if (!name) return undefined
  if (!(name in icons)) throw new Error(`Add the "${name}" icon to nav-icons.tsx`)
  const Icon = icons[name as keyof typeof icons]
  return <Icon aria-hidden="true" />
}

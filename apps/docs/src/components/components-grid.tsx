import { Link } from "@tanstack/react-router"

import { getComponentPages } from "../lib/source.js"

/** Every component page, for the components index */
export function ComponentsGrid() {
  const pages = getComponentPages()

  return (
    <ul className="not-prose my-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((page) => (
        <li key={page.url}>
          <Link
            to="/docs/$"
            params={{ _splat: page.slugs.join("/") }}
            className="group flex h-full flex-col rounded-xl border bg-fd-card p-4 transition-colors hover:bg-fd-accent/40"
          >
            <span className="font-medium text-fd-foreground">{page.data.title}</span>
            {page.data.description && (
              <span className="mt-1 text-sm text-fd-muted-foreground">{page.data.description}</span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  )
}

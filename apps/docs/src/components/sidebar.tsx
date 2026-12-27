import { ArrowUpRight, SidebarLeft, X } from "@kova-ui/icons"
import { Link } from "@tanstack/react-router"
import { usePathname } from "fumadocs-core/framework"
import type { Item, Node } from "fumadocs-core/page-tree"
import {
  SidebarCollapseTrigger,
  SidebarContent,
  SidebarDrawerContent,
  SidebarDrawerOverlay,
  SidebarTrigger,
} from "fumadocs-ui/components/sidebar/base"
import { useTreeContext } from "fumadocs-ui/contexts/tree"
import { useDocsLayout } from "fumadocs-ui/layouts/docs"
import type { SidebarProps } from "fumadocs-ui/layouts/docs/slots/sidebar"
import { Accordion } from "kova-ui/components"
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react"

import { version } from "../../../../packages/ui/package.json"
import { githubUrl } from "../lib/shared.js"

type Section = { name: string; icon: ReactNode; pages: Item[] }

/** The page tree's separators, each with the pages under it */
function toSections(nodes: Node[]) {
  const sections: Section[] = []
  const visit = (node: Node) => {
    if (node.type === "separator") {
      sections.push({ name: String(node.name), icon: node.icon, pages: [] })
    } else if (node.type === "page") {
      sections.at(-1)?.pages.push(node)
    } else {
      if (node.index) visit(node.index)
      node.children.forEach(visit)
    }
  }
  nodes.forEach(visit)
  return sections
}

function SidebarNav() {
  const { root } = useTreeContext()
  const pathname = usePathname().replace(/(.)\/$/, "$1")
  const sections = useMemo(() => toSections(root.children), [root])
  const current = sections.find((section) => section.pages.some((page) => page.url === pathname))
  const [open, setOpen] = useState(current ? [current.name] : [])
  const [lastPathname, setLastPathname] = useState(pathname)
  const nav = useRef<HTMLElement>(null)

  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    if (current) setOpen([current.name])
  }

  // A section that is still opening has no room to scroll to its page yet
  useEffect(() => {
    let stale = false
    const frame = requestAnimationFrame(async () => {
      const animations = nav.current?.getAnimations({ subtree: true }) ?? []
      await Promise.allSettled(animations.map((animation) => animation.finished))
      if (stale) return
      nav.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: "nearest" })
    })
    return () => {
      stale = true
      cancelAnimationFrame(frame)
    }
  }, [pathname])

  return (
    <nav ref={nav} aria-label="Documentation" className="docs-nav">
      <Accordion value={open} onValueChange={setOpen} hiddenUntilFound>
        {sections.map((section) => (
          <Accordion.Item key={section.name} value={section.name}>
            <Accordion.Header render={<h2 />} className="docs-nav-header">
              <Accordion.Trigger className="docs-nav-trigger">
                {section.icon}
                <span>{section.name}</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="docs-nav-panel">
              <ul>
                {section.pages.map((page) => (
                  <li key={page.url}>
                    <Link
                      to={page.url}
                      activeOptions={{ exact: true }}
                      preload="intent"
                      className="docs-nav-link"
                    >
                      {page.icon}
                      <span>{page.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </nav>
  )
}

function SidebarBody({ action }: { action: ReactNode }) {
  const { menuItems, slots } = useDocsLayout()

  return (
    <>
      <div className="docs-sidebar-header">
        {slots.navTitle && <slots.navTitle className="docs-sidebar-title" />}
        {action}
      </div>
      <a href={`${githubUrl}/releases`} className="docs-sidebar-version">
        <span>
          <span>Latest version</span>
          <span>{version}</span>
        </span>
        <ArrowUpRight aria-hidden="true" />
      </a>
      {slots.searchTrigger && (
        <slots.searchTrigger.full hideIfDisabled className="docs-sidebar-search" />
      )}
      <SidebarNav />
      <div className="docs-sidebar-footer">
        {menuItems.map(
          (item) =>
            item.type === "icon" && (
              <a
                key={item.url}
                href={item.url}
                aria-label={item.label}
                className="docs-sidebar-button"
              >
                {item.icon}
              </a>
            ),
        )}
        {slots.themeSwitch && <slots.themeSwitch />}
      </div>
    </>
  )
}

/** Goes in the `sidebar` slot of Fumadocs' `DocsLayout` */
export function Sidebar({ collapsible = true }: SidebarProps) {
  const { slots } = useDocsLayout()

  return (
    <>
      <SidebarContent>
        {({ collapsed, hovered, ref, ...hoverProps }) => (
          <>
            <div data-sidebar-placeholder="" className="docs-sidebar-column">
              {collapsed && <div className="docs-sidebar-edge" {...hoverProps} />}
              <aside
                id="nd-sidebar"
                ref={ref}
                data-collapsed={collapsed}
                data-hovered={collapsed && hovered}
                inert={collapsed && !hovered}
                className="docs-sidebar"
                {...hoverProps}
              >
                <SidebarBody
                  action={
                    collapsible && (
                      <SidebarCollapseTrigger className="docs-sidebar-button">
                        <SidebarLeft aria-hidden="true" />
                      </SidebarCollapseTrigger>
                    )
                  }
                />
              </aside>
            </div>
            {collapsed && (
              <div data-sidebar-panel="" inert={hovered} className="docs-sidebar-floating">
                <SidebarCollapseTrigger className="docs-sidebar-button">
                  <SidebarLeft aria-hidden="true" />
                </SidebarCollapseTrigger>
                {slots.searchTrigger && <slots.searchTrigger.sm hideIfDisabled />}
              </div>
            )}
          </>
        )}
      </SidebarContent>
      <SidebarDrawerOverlay className="docs-sidebar-overlay" />
      <SidebarDrawerContent className="docs-sidebar">
        <SidebarBody
          action={
            <SidebarTrigger className="docs-sidebar-button">
              <X aria-hidden="true" />
            </SidebarTrigger>
          }
        />
      </SidebarDrawerContent>
    </>
  )
}

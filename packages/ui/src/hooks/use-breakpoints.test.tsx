import { renderHook } from "@testing-library/react"
import { afterEach, expect, test } from "vite-plus/test"

import { cache, useBreakpoint } from "./use-breakpoints.js"

const root = document.documentElement

afterEach(() => {
  cache.clear()
  root.removeAttribute("style")
})

test("reads a declared breakpoint in rem or px", () => {
  root.style.setProperty("--breakpoint-sm", "36rem")
  root.style.setProperty("--breakpoint-lg", "900px")
  renderHook(() => [useBreakpoint("sm"), useBreakpoint("lg")])
  expect(cache.get("sm")).toBe(576)
  expect(cache.get("lg")).toBe(900)
})

test("doesn't cache the default of an undeclared breakpoint", () => {
  renderHook(() => useBreakpoint("md"))
  expect(cache.has("md")).toBe(false)
})

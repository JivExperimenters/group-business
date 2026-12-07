import { useSyncExternalStore } from "react"

export type HeroGridColor = "ink" | "green" | "muted"
export type HeroGridSettings = {
  squareSize: number
  gridGap: number
  flickerChance: number
  maxOpacity: number
  fade: number
  color: HeroGridColor
}

export const HERO_GRID_DEFAULTS: HeroGridSettings = {
  squareSize: 5, gridGap: 7, flickerChance: 0.15, maxOpacity: 0.11, fade: 95, color: "green",
}

let settings = HERO_GRID_DEFAULTS
const listeners = new Set<() => void>()

export function getHeroGrid() {
  return settings
}

export function setHeroGrid(partial: Partial<HeroGridSettings>) {
  settings = { ...settings, ...partial }
  listeners.forEach((listener) => listener())
}

export function subscribeHeroGrid(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const useHeroGrid = import.meta.env.DEV
  ? function useHeroGridStore() {
      return useSyncExternalStore(subscribeHeroGrid, getHeroGrid)
    }
  : function useHeroGridDefaults() {
      return HERO_GRID_DEFAULTS
    }

export function resolveHeroGridColor(color: HeroGridColor) {
  const tokens = { ink: "--foreground", green: "--primary", muted: "--muted-foreground" }
  return getComputedStyle(document.documentElement).getPropertyValue(tokens[color]).trim() || "rgb(60, 45, 30)"
}

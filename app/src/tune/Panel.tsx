import { useState } from "react"

import {
  HERO_GRID_DEFAULTS,
  setHeroGrid,
  useHeroGrid,
  type HeroGridColor,
  type HeroGridSettings,
} from "./heroGridTune"

const SLIDERS = [
  { key: "squareSize", label: "Square Size", min: 2, max: 8, step: 1, unit: " px" },
  { key: "gridGap", label: "Gap", min: 2, max: 14, step: 1, unit: " px" },
  { key: "flickerChance", label: "Flicker", min: 0.05, max: 1, step: 0.05, unit: "" },
  { key: "maxOpacity", label: "Max Opacity", min: 0.05, max: 0.5, step: 0.01, unit: "" },
  { key: "fade", label: "Fade", min: 30, max: 100, step: 5, unit: " %" },
] as const

export default function Panel() {
  const settings = useHeroGrid()
  const [savedA, setSavedA] = useState<HeroGridSettings | null>(null)
  const [current, setCurrent] = useState<HeroGridSettings | null>(null)
  const [copied, setCopied] = useState(false)
  const [copyProblem, setCopyProblem] = useState(false)

  function change(partial: Partial<HeroGridSettings>) {
    setHeroGrid(partial)
    setCurrent(null)
    setCopied(false)
    setCopyProblem(false)
  }

  function compare() {
    if (current) {
      setHeroGrid(current)
      setCurrent(null)
    } else if (savedA) {
      setCurrent({ ...settings })
      setHeroGrid(savedA)
    }
    setCopied(false)
    setCopyProblem(false)
  }

  async function copyValues() {
    const { squareSize, gridGap, flickerChance, maxOpacity, fade, color } = settings
    const literal = `export const HERO_GRID_DEFAULTS: HeroGridSettings = {
  squareSize: ${squareSize}, gridGap: ${gridGap}, flickerChance: ${flickerChance}, maxOpacity: ${maxOpacity}, fade: ${fade}, color: "${color}",
}`
    try {
      await navigator.clipboard.writeText(literal)
      setCopied(true)
      setCopyProblem(false)
    } catch {
      setCopyProblem(true)
    }
  }

  return (
    <aside aria-label="Hero Grid" className="fixed right-4 bottom-4 z-50 w-72 rounded-2xl border bg-card p-4 shadow-lg text-sm">
      <h2 className="mb-3 font-bold">Hero Grid</h2>
      <div className="flex flex-col gap-3">
        {SLIDERS.map(({ key, label, min, max, step, unit }) => (
          <div key={key}>
            <label htmlFor={`hero-grid-${key}`} className="flex justify-between gap-2">
              {label}
              <output htmlFor={`hero-grid-${key}`}>{settings[key]}{unit}</output>
            </label>
            <input
              id={`hero-grid-${key}`}
              className="w-full"
              type="range"
              min={min}
              max={max}
              step={step}
              value={settings[key]}
              onChange={(event) => change({ [key]: Number(event.target.value) })}
            />
          </div>
        ))}
        <label className="flex justify-between gap-2" htmlFor="hero-grid-color">
          Color
          <select
            id="hero-grid-color"
            value={settings.color}
            onChange={(event) => change({ color: event.target.value as HeroGridColor })}
          >
            <option value="ink">Ink</option>
            <option value="green">Green</option>
            <option value="muted">Muted</option>
          </select>
        </label>
        <div className="flex flex-wrap gap-3 [&>button]:cursor-pointer [&>button]:underline disabled:[&>button]:cursor-default disabled:[&>button]:opacity-50">
          <button type="button" onClick={() => change(HERO_GRID_DEFAULTS)}>Reset</button>
          <button type="button" onClick={() => {
            setSavedA({ ...settings })
            setCurrent(null)
          }}>Save A</button>
          <button type="button" disabled={!savedA} onClick={compare}>{current ? "Show Current" : "Show A"}</button>
          <button type="button" onClick={copyValues}>{copied ? "Copied" : "Copy Values"}</button>
        </div>
        <p className={copyProblem ? "text-destructive" : "sr-only"} aria-live="polite">
          {copyProblem ? "Couldn't copy values. Check clipboard access." : copied ? "Copied" : ""}
        </p>
      </div>
    </aside>
  )
}

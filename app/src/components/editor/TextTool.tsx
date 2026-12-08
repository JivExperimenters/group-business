import { useState } from "react"

import { measureTextBox } from "@/components/editor/LayerView"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { applyPreset, clampToPrintArea, presetsFor } from "@/lib/design"
import type { Side, TextLayer } from "@/lib/types"

const FONTS = [
  { value: "Figtree Variable", label: "Figtree" },
  { value: "Georgia, serif", label: "Georgia" },
  { value: "Impact, 'Arial Narrow Bold', sans-serif", label: "Impact" },
] as const

const INK_COLORS = [
  { value: "#111111", label: "Black" },
  { value: "#ffffff", label: "White" },
  { value: "#b3261e", label: "Red" },
  { value: "#1f2a44", label: "Navy" },
  { value: "#d4a017", label: "Gold" },
] as const

interface TextToolProps {
  side: Side
  selectedLayer: TextLayer | null
  hasLogo: boolean
  darkShirt: boolean
  onLayer: (layer: TextLayer) => void
}

export function TextTool({ side, selectedLayer, hasLogo, darkShirt, onLayer }: TextToolProps) {
  const [text, setText] = useState(selectedLayer?.text ?? "")
  const [font, setFont] = useState(selectedLayer?.font ?? (FONTS[0].value as string))
  // Default ink contrasts with the shirt: white on dark shirts, black on light ones.
  const [color, setColor] = useState<string>(selectedLayer?.color ?? (darkShirt ? "#ffffff" : INK_COLORS[0].value))

  function updateSelected(nextText: string, nextFont: string, nextColor: string) {
    if (!selectedLayer) return
    const box = measureTextBox(nextText, nextFont)
    onLayer(
      clampToPrintArea(
        {
          ...selectedLayer,
          text: nextText,
          font: nextFont,
          color: nextColor,
          aspect: box.height / box.width,
        },
        side,
      ) as TextLayer,
    )
  }

  function addText() {
    const box = measureTextBox(text, font)
    const layer: TextLayer = {
      id: crypto.randomUUID(),
      kind: "text",
      text,
      font,
      color,
      aspect: box.height / box.width,
      x: 0.5,
      y: 0.5,
      width: 0.6,
    }
    // With a logo already up top, new text goes to the bottom of the print area instead of on top of it.
    const placed = hasLogo ? clampToPrintArea({ ...layer, y: 1 }, side) : applyPreset(layer, side, presetsFor(side)[0])
    onLayer(placed as TextLayer)
  }

  return (
    <section className="space-y-3 py-5">
      <h2 className="text-xl font-bold tracking-tight">Text</h2>
      <div className="space-y-2">
        <Label htmlFor="shirt-text">Shirt Text</Label>
        <div className="flex gap-2">
          <Input
            id="shirt-text"
            className="h-11 min-w-0 flex-1 text-base"
            maxLength={30}
            value={text}
            onChange={(event) => {
              const next = event.currentTarget.value
              setText(next)
              updateSelected(next, font, color)
            }}
          />
          <Button type="button" size="xl" variant="outline" disabled={text.trim() === ""} onClick={addText}>
            Add Text
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
        <div className="w-36 shrink-0 space-y-2">
          <Label htmlFor="shirt-font">Font</Label>
          <NativeSelect
            id="shirt-font"
            size="lg"
            className="w-full"
            value={font}
            onChange={(event) => {
              const next = event.currentTarget.value
              setFont(next)
              updateSelected(text, next, color)
            }}
          >
            {FONTS.map((option) => (
              <NativeSelectOption key={option.value} value={option.value}>
                {option.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Text Color</legend>
          <div className="flex flex-wrap gap-2">
            {INK_COLORS.map((ink) => (
              <label key={ink.value} className="cursor-pointer rounded-full">
                <input
                  type="radio"
                  name="text-color"
                  value={ink.value}
                  checked={color === ink.value}
                  onChange={() => {
                    setColor(ink.value)
                    updateSelected(text, font, ink.value)
                  }}
                  aria-label={ink.label}
                  className="size-11 appearance-none rounded-full border border-foreground/25 shadow-sm outline-none checked:ring-2 checked:ring-primary checked:ring-offset-2 checked:ring-offset-card focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  style={{ backgroundColor: ink.value }}
                />
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  )
}

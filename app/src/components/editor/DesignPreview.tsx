import { LayerArtwork, layerPosition } from "@/components/editor/LayerView"
import { SHIRT_COLORS, ShirtStage } from "@/components/editor/ShirtStage"
import type { Design } from "@/lib/types"

export function DesignPreview({ design, width = "w-24" }: { design: Design; width?: string }) {
  const color = SHIRT_COLORS.find((option) => option.value === design.shirtColor) ?? SHIRT_COLORS[0]

  return (
    <div aria-hidden="true" className={`pointer-events-none shrink-0 ${width}`}>
      <ShirtStage side="front" shirtColor={color.hex} dark={color.dark} className={`h-auto ${width}`}>
        {design.sides.front.map((layer) => (
          <div key={layer.id} className="absolute" style={layerPosition(layer, "front")}>
            <LayerArtwork layer={layer} />
          </div>
        ))}
      </ShirtStage>
    </div>
  )
}

import { useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react"
import { cn } from "cn"

import { layerHeight, NUDGE, nudge, resize } from "@/lib/design"
import type { Layer, Side, TextLayer } from "@/lib/types"

export function measureTextBox(text: string, font: string) {
  const canvas = document.createElement("canvas")
  const context = canvas.getContext("2d")
  if (!context) return { width: 120, height: 130 }
  context.font = `700 100px ${font}`
  return {
    width: Math.ceil(context.measureText(text || " ").width) + 20,
    height: 130,
  }
}

export function layerPosition(layer: Layer, side: Side): CSSProperties {
  const height = layerHeight(layer, side)
  return {
    left: `${(layer.x - layer.width / 2) * 100}%`,
    top: `${(layer.y - height / 2) * 100}%`,
    width: `${layer.width * 100}%`,
    height: `${height * 100}%`,
  }
}

export function LayerArtwork({ layer }: { layer: Layer }) {
  if (layer.kind === "art") {
    return <img src={layer.src} alt="" className="pointer-events-none size-full object-contain" />
  }

  const box = measureTextBox(layer.text, layer.font)
  return (
    <svg
      viewBox={`0 0 ${box.width} ${box.height}`}
      className="pointer-events-none size-full overflow-visible"
      aria-hidden="true"
    >
      <text
        x={box.width / 2}
        y={box.height / 2}
        dominantBaseline="central"
        textAnchor="middle"
        fontFamily={layer.font}
        fontSize="100"
        fontWeight="700"
        fill={layer.color}
      >
        {layer.text}
      </text>
    </svg>
  )
}

interface DragState {
  pointerId: number
  startX: number
  startY: number
  boxWidth: number
  boxHeight: number
  layer: Layer
}

interface ResizeState {
  pointerId: number
  startX: number
  boxWidth: number
  layer: Layer
}

interface LayerViewProps {
  layer: Layer
  side: Side
  selected: boolean
  onSelect: () => void
  onChange: (layer: Layer) => void
  onRemove: () => void
}

export function LayerView({ layer, side, selected, onSelect, onChange, onRemove }: LayerViewProps) {
  const drag = useRef<DragState | null>(null)
  const resizing = useRef<ResizeState | null>(null)
  const ariaLabel = layer.kind === "art" ? `Logo on the ${side}` : `Text: ${layer.text}`

  function startDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.parentElement?.getBoundingClientRect()
    if (!box) return
    event.stopPropagation()
    event.currentTarget.focus()
    event.currentTarget.setPointerCapture(event.pointerId)
    onSelect()
    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      boxWidth: box.width,
      boxHeight: box.height,
      layer,
    }
  }

  function moveLayer(event: ReactPointerEvent<HTMLDivElement>) {
    const start = drag.current
    if (!start || start.pointerId !== event.pointerId) return
    onChange(
      nudge(
        start.layer,
        side,
        (event.clientX - start.startX) / start.boxWidth,
        (event.clientY - start.startY) / start.boxHeight,
      ),
    )
  }

  function startResize(event: ReactPointerEvent<HTMLSpanElement>) {
    const layerElement = event.currentTarget.parentElement
    const box = layerElement?.parentElement?.getBoundingClientRect()
    if (!box) return
    event.preventDefault()
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    onSelect()
    resizing.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      boxWidth: box.width,
      layer,
    }
  }

  function moveHandle(event: ReactPointerEvent<HTMLSpanElement>) {
    const start = resizing.current
    if (!start || start.pointerId !== event.pointerId) return
    event.stopPropagation()
    onChange(resize(start.layer, side, start.layer.width + (event.clientX - start.startX) / start.boxWidth))
  }

  return (
    <div
      data-layer-id={layer.id}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      className={cn(
        "absolute touch-none outline-none",
        selected && "ring-2 ring-primary",
        "focus-visible:ring-[3px] focus-visible:ring-ring/60",
      )}
      style={layerPosition(layer, side)}
      onFocus={onSelect}
      onPointerDown={startDrag}
      onPointerMove={moveLayer}
      onPointerUp={() => {
        drag.current = null
      }}
      onPointerCancel={() => {
        drag.current = null
      }}
      onKeyDown={(event) => {
        const amount = NUDGE * (event.shiftKey ? 5 : 1)
        const movement: Partial<Record<typeof event.key, [number, number]>> = {
          ArrowLeft: [-amount, 0],
          ArrowRight: [amount, 0],
          ArrowUp: [0, -amount],
          ArrowDown: [0, amount],
        }
        const delta = movement[event.key]
        if (delta) {
          event.preventDefault()
          onChange(nudge(layer, side, delta[0], delta[1]))
        } else if (event.key === "Delete" || event.key === "Backspace") {
          event.preventDefault()
          onRemove()
        }
      }}
    >
      <LayerArtwork layer={layer} />
      {selected && (
        <span
          aria-hidden="true"
          className="absolute -right-2.5 -bottom-2.5 size-5 touch-none rounded-full border-2 border-card bg-primary shadow-sm"
          onPointerDown={startResize}
          onPointerMove={moveHandle}
          onPointerUp={() => {
            resizing.current = null
          }}
          onPointerCancel={() => {
            resizing.current = null
          }}
        />
      )}
    </div>
  )
}

export function isTextLayer(layer: Layer | null): layer is TextLayer {
  return layer?.kind === "text"
}

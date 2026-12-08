import type { PointerEventHandler, ReactNode } from "react"
import { cn } from "cn"

import { PRINT_AREA } from "@/lib/design"
import type { Side } from "@/lib/types"

export const SHIRT_COLORS = [
  { value: "white", hex: "#ffffff", label: "White", dark: false },
  { value: "heather", hex: "#b8bcc2", label: "Heather Gray", dark: false },
  { value: "black", hex: "#222222", label: "Black", dark: true },
  { value: "navy", hex: "#1f2a44", label: "Navy", dark: true },
  { value: "red", hex: "#b3261e", label: "Red", dark: true },
  { value: "forest", hex: "#2f5d3a", label: "Forest Green", dark: true },
] as const

// Percent of the stage, measured on the mockup SVGs (viewBox 170 x 141): the box sits on the torso,
// starting below the neckline. The back neckline is higher, so the back box starts higher.
const PRINT_BOX: Record<Side, { left: number; top: number; width: number }> = {
  front: { left: 34.2, top: 22, width: 31.8 },
  back: { left: 34.2, top: 15, width: 31.8 },
}

interface ShirtStageProps {
  side: Side
  shirtColor: string
  dark?: boolean
  children?: ReactNode
  className?: string
  onPrintAreaPointerDown?: PointerEventHandler<HTMLDivElement>
}

export function ShirtStage({
  side,
  shirtColor,
  dark = false,
  children,
  className,
  onPrintAreaPointerDown,
}: ShirtStageProps) {
  const imageUrl = `${import.meta.env.BASE_URL}mockups/tee-${side}.svg`
  const printBox = PRINT_BOX[side]

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[170/141] h-[calc(45vh-5rem)] max-h-full max-w-full md:h-auto md:w-full",
        className,
      )}
      onPointerDown={onPrintAreaPointerDown}
    >
      <img
        src={imageUrl}
        alt={side === "front" ? "Front of the shirt" : "Back of the shirt"}
        className="absolute inset-0 size-full object-contain"
      />
      {shirtColor !== "#ffffff" && (
        <div
          className="pointer-events-none absolute inset-0 mix-blend-multiply"
          style={{
            backgroundColor: shirtColor,
            maskImage: `url(${imageUrl})`,
            WebkitMaskImage: `url(${imageUrl})`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      )}
      <div
        className="absolute"
        style={{
          left: `${printBox.left}%`,
          top: `${printBox.top}%`,
          width: `${printBox.width}%`,
          aspectRatio: PRINT_AREA[side].width / PRINT_AREA[side].height,
        }}
      >
        <div data-print-area className="pointer-events-auto relative size-full">
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 border-2 border-dashed",
              dark ? "border-white/70" : "border-muted-foreground/50",
            )}
          />
          {children}
        </div>
      </div>
    </div>
  )
}

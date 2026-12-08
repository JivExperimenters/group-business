import { Button } from "@/components/ui/button"
import { clampToPrintArea } from "@/lib/design"
import type { Layer, Side } from "@/lib/types"

const ROWS = ["Top", "Middle", "Bottom"] as const
const COLUMNS = ["Left", "Center", "Right"] as const
// ponytail: 0 and 1 are the print-area edges; clampToPrintArea pulls the layer in so its own edge lines up.
const STOPS = [0, 0.5, 1]

function anchorName(row: number, column: number) {
  return row === 1 && column === 1 ? "Center" : `${ROWS[row]} ${COLUMNS[column]}`
}

function isAt(layer: Layer, placed: Layer) {
  return Math.abs(layer.x - placed.x) < 1e-6 && Math.abs(layer.y - placed.y) < 1e-6
}

interface PlacementToolProps {
  side: Side
  selectedLayer: Layer | null
  onLayer: (layer: Layer) => void
  onRemove: () => void
}

export function PlacementTool({ side, selectedLayer, onLayer, onRemove }: PlacementToolProps) {
  return (
    <section className="space-y-3 py-5">
      <h2 className="text-xl font-bold tracking-tight">Placement</h2>
      <div className="flex items-start gap-4">
        <div
          role="group"
          aria-label="Position on Print Area"
          className="grid w-fit shrink-0 grid-cols-3 gap-1 rounded-2xl border border-dashed border-muted-foreground/50 p-1"
        >
          {STOPS.map((y, row) =>
            STOPS.map((x, column) => {
              const placed = selectedLayer ? (clampToPrintArea({ ...selectedLayer, x, y }, side) as Layer) : null
              const current = selectedLayer !== null && placed !== null && isAt(selectedLayer, placed)
              return (
                <button
                  key={`${row}-${column}`}
                  type="button"
                  aria-label={anchorName(row, column)}
                  aria-pressed={current}
                  disabled={!placed}
                  onClick={() => placed && onLayer(placed)}
                  className="group/anchor flex size-11 items-center justify-center rounded-xl outline-none transition-[background-color,transform] duration-150 ease-out hover:bg-secondary/70 focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-95 disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full bg-muted-foreground/50 transition-[background-color,transform] duration-150 ease-out group-aria-pressed/anchor:scale-125 group-aria-pressed/anchor:bg-primary"
                  />
                </button>
              )
            }),
          )}
        </div>
        <div className="space-y-3">
          {!selectedLayer && <p className="text-sm text-muted-foreground">Select a logo or text on the shirt first.</p>}
          <Button type="button" variant="outline" disabled={!selectedLayer} onClick={onRemove}>
            Remove
          </Button>
        </div>
      </div>
    </section>
  )
}

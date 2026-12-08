import { SHIRT_COLORS } from "@/components/editor/ShirtStage"

export function ShirtColorTool({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const selected = SHIRT_COLORS.find((color) => color.value === value) ?? SHIRT_COLORS[0]

  return (
    <section className="space-y-3 py-5 first:pt-0">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-bold tracking-tight">Shirt Color</h2>
        <p className="text-sm text-muted-foreground">{selected.label}</p>
      </div>
      <fieldset>
        <legend className="sr-only">Shirt Color</legend>
        <div className="flex flex-wrap gap-3">
          {SHIRT_COLORS.map((color) => (
            <label key={color.value} className="cursor-pointer rounded-full">
              <input
                type="radio"
                name="shirt-color"
                value={color.value}
                checked={value === color.value}
                onChange={(event) => onChange(event.currentTarget.value)}
                aria-label={color.label}
                className="size-11 appearance-none rounded-full border border-foreground/25 shadow-sm outline-none transition-shadow checked:ring-2 checked:ring-primary checked:ring-offset-2 checked:ring-offset-card focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                style={{ backgroundColor: color.hex }}
              />
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  )
}

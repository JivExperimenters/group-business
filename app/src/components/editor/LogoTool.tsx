import { useRef, useState, type ChangeEvent } from "react"

import { Button } from "@/components/ui/button"
import { applyPreset, checkUpload, fitSize, presetsFor, SAVE_MAX_PX } from "@/lib/design"
import type { ArtLayer, Side } from "@/lib/types"

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error("That image couldn't be read."))
    image.src = url
  })
}

export function LogoTool({ side, onLayer }: { side: Side; onLayer: (layer: ArtLayer) => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [warning, setWarning] = useState<string | null>(null)

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return

    setError(null)
    setWarning(null)
    const objectUrl = URL.createObjectURL(file)

    try {
      const image = await loadImage(objectUrl)
      const check = checkUpload({
        type: file.type,
        size: file.size,
        width: image.naturalWidth,
        height: image.naturalHeight,
      })
      if (check.status === "error") {
        setError(check.message)
        return
      }
      if (check.status === "warning") setWarning(check.message)

      const fitted = fitSize(image.naturalWidth, image.naturalHeight, SAVE_MAX_PX)
      const canvas = document.createElement("canvas")
      canvas.width = fitted.width
      canvas.height = fitted.height
      const context = canvas.getContext("2d")
      if (!context) throw new Error("That image couldn't be prepared.")
      context.drawImage(image, 0, 0, fitted.width, fitted.height)
      const outputType = file.type === "image/jpeg" ? "image/jpeg" : "image/png"
      const src = outputType === "image/jpeg" ? canvas.toDataURL(outputType, 0.85) : canvas.toDataURL(outputType)
      const layer: ArtLayer = {
        id: crypto.randomUUID(),
        kind: "art",
        src,
        aspect: fitted.height / fitted.width,
        x: 0.5,
        y: 0.5,
        width: 0.5,
      }
      onLayer(applyPreset(layer, side, presetsFor(side)[0]) as ArtLayer)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "That image couldn't be prepared.")
    } finally {
      URL.revokeObjectURL(objectUrl)
      input.value = ""
    }
  }

  return (
    <section className="space-y-3 py-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold tracking-tight">Logo</h2>
        <Button type="button" size="xl" variant="outline" onClick={() => inputRef.current?.click()}>
          Upload Logo
        </Button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        aria-label="Upload Logo File"
        className="hidden"
        onChange={handleFile}
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {warning && <p className="text-sm text-muted-foreground">{warning}</p>}
    </section>
  )
}

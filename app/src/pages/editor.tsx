import { useRef, useState } from "react"

import { InkColors } from "@/components/editor/InkColors"
import { LayerView, isTextLayer } from "@/components/editor/LayerView"
import { LogoTool } from "@/components/editor/LogoTool"
import { PlacementTool } from "@/components/editor/PlacementTool"
import { SaveDialog } from "@/components/editor/SaveDialog"
import { ShirtColorTool } from "@/components/editor/ShirtColorTool"
import { SHIRT_COLORS, ShirtStage } from "@/components/editor/ShirtStage"
import { TextTool } from "@/components/editor/TextTool"
import { SiteShell } from "@/components/site/SiteShell"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { newDesign } from "@/lib/design"
import { formatMoney } from "@/lib/format"
import { BLANK_LABELS } from "@/lib/form"
import { mountPage } from "@/lib/mount"
import { readDesign, readRequests, saveDesign } from "@/lib/storage"
import type { Design, Layer, SavedRequest, Side } from "@/lib/types"

// The track is bg-secondary, so the chosen side needs its own surface to show up.
const SIDE_BUTTON =
  "h-10 px-5 aria-pressed:bg-card aria-pressed:font-semibold aria-pressed:shadow-sm aria-pressed:hover:bg-card"

interface EditorData {
  request: SavedRequest | null
  design: Design | null
  designError: string | null
}

function loadEditor(): EditorData {
  const reference = new URLSearchParams(location.search).get("ref")
  if (!reference) return { request: null, design: null, designError: null }

  let request: SavedRequest | null = null
  try {
    request = readRequests().find((saved) => saved.reference === reference) ?? null
  } catch {
    return { request: null, design: null, designError: null }
  }
  if (!request) return { request: null, design: null, designError: null }

  try {
    return { request, design: readDesign(reference) ?? newDesign(reference), designError: null }
  } catch (caught) {
    return {
      request,
      design: newDesign(reference),
      designError: caught instanceof Error ? caught.message : "Saved designs in this browser can't be read.",
    }
  }
}

function Message({ children }: { children: string }) {
  return (
    <SiteShell>
      <section className="mx-auto flex max-w-2xl flex-col items-start gap-4 py-12 sm:py-16">
        <p className="text-lg">{children}</p>
        <Button asChild variant="link" className="px-0">
          <a href="b.html">Back to Version B</a>
        </Button>
      </section>
    </SiteShell>
  )
}

function Editor() {
  const [initial] = useState(loadEditor)
  const [request, setRequest] = useState(initial.request)
  const [design, setDesign] = useState(initial.design)
  const [side, setSide] = useState<Side>("front")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState<{ kind: "status" | "error"; text: string } | null>(null)
  const [savedOpen, setSavedOpen] = useState(false)
  const saveButtonRef = useRef<HTMLButtonElement>(null)

  if (!request || !design) return <Message>We couldn't find that saved request in this browser.</Message>
  if (request.version !== "B") return <Message>The shirt editor is for requests saved in Version B.</Message>

  const activeRequest = request
  const activeDesign = design
  const selectedColor = SHIRT_COLORS.find((color) => color.value === activeDesign.shirtColor) ?? SHIRT_COLORS[0]
  const selectedLayer = activeDesign.sides[side].find((layer) => layer.id === selectedId) ?? null
  const blankLabel = activeRequest.blank === "" ? "Shirt" : BLANK_LABELS[activeRequest.blank]

  function changeDesign(update: (current: Design) => Design) {
    setDesign((current) => (current ? update(current) : current))
    setSaveMessage(null)
  }

  function putLayer(layer: Layer) {
    changeDesign((current) => {
      const layers = current.sides[side]
      const exists = layers.some((saved) => saved.id === layer.id)
      const nextLayers = exists
        ? layers.map((saved) => (saved.id === layer.id ? layer : saved))
        : [...layers.filter((saved) => saved.kind !== layer.kind), layer]
      return { ...current, sides: { ...current.sides, [side]: nextLayers } }
    })
    setSelectedId(layer.id)
  }

  function removeSelected() {
    if (!selectedId) return
    changeDesign((current) => ({
      ...current,
      sides: { ...current.sides, [side]: current.sides[side].filter((layer) => layer.id !== selectedId) },
    }))
    setSelectedId(null)
  }

  function chooseSide(next: Side) {
    setSide(next)
    setSelectedId(null)
  }

  function handleRequestChange(updated: SavedRequest) {
    setRequest(updated)
    if (updated.backColors === 0 && side === "back") chooseSide("front")
  }

  function handleSave() {
    const designToSave =
      activeRequest.backColors === 0
        ? { ...activeDesign, sides: { ...activeDesign.sides, back: [] } }
        : activeDesign
    try {
      saveDesign(designToSave)
      setSaveMessage({ kind: "status", text: "Design saved." })
      setSavedOpen(true)
    } catch (caught) {
      setSaveMessage({
        kind: "error",
        text: caught instanceof Error ? caught.message : "Designs in this browser can't be saved.",
      })
    }
  }

  return (
    <SiteShell>
      <div className="py-6 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Design Your Shirt</h1>
            <p className="text-lg text-muted-foreground">
              {activeRequest.club} · {activeRequest.quantity} shirts · {blankLabel} · Demo Estimate{" "}
              {formatMoney(activeRequest.totalCents)}
            </p>
          </div>
          <a href="b.html" className="text-primary underline-offset-4 hover:underline">
            Back to Version B
          </a>
        </div>

        <div className="mt-6 grid items-start gap-0 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
          {/* Phone: "contents" lets the shirt stick on its own and the save card drop below the tools.
              Desktop: shirt and save card stick together in the left column. */}
          <div className="contents md:sticky md:top-6 md:flex md:flex-col md:gap-4">
          <section className="sticky top-0 z-10 flex max-h-[45vh] flex-col gap-3 bg-background py-3 md:static md:max-h-none md:py-0">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-4xl bg-secondary p-1" role="group" aria-label="Shirt Side">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className={SIDE_BUTTON}
                  aria-pressed={side === "front"}
                  onClick={() => chooseSide("front")}
                >
                  Front
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className={SIDE_BUTTON}
                  aria-pressed={side === "back"}
                  disabled={activeRequest.backColors === 0}
                  onClick={() => chooseSide("back")}
                >
                  Back
                </Button>
              </div>
              {activeRequest.backColors === 0 && (
                <p className="text-sm text-muted-foreground">No back print in this quote.</p>
              )}
            </div>
            <ShirtStage
              side={side}
              shirtColor={selectedColor.hex}
              dark={selectedColor.dark}
              className="md:mx-auto md:max-w-[calc((100svh_-_13rem)*170/141)]"
              onPrintAreaPointerDown={() => setSelectedId(null)}
            >
              {activeDesign.sides[side].map((layer) => (
                <LayerView
                  key={layer.id}
                  layer={layer}
                  side={side}
                  selected={layer.id === selectedId}
                  onSelect={() => setSelectedId(layer.id)}
                  onChange={putLayer}
                  onRemove={removeSelected}
                />
              ))}
            </ShirtStage>
          </section>

          <section
            aria-label="Save Your Design"
            className="order-last mt-4 flex flex-col gap-2 rounded-2xl bg-card p-4 ring-1 ring-foreground/10 md:order-none md:mt-0"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold tabular-nums">{formatMoney(activeRequest.totalCents)}</span>
                <span className="text-sm text-muted-foreground">{activeRequest.quantity} shirts · Demo Estimate</span>
              </p>
              <Button ref={saveButtonRef} type="button" size="xl" onClick={handleSave}>
                Save Design
              </Button>
            </div>
            {saveMessage?.kind === "status" && (
              <p role="status" className="text-sm text-muted-foreground">
                {saveMessage.text}
              </p>
            )}
            {saveMessage?.kind === "error" && (
              <p role="alert" className="text-sm text-destructive">
                {saveMessage.text}
              </p>
            )}
          </section>
          </div>

          <Card className="rounded-t-[2rem] rounded-b-none border-t bg-card md:rounded-2xl">
            <CardContent className="divide-y">
              {initial.designError && (
                <p role="alert" className="pb-6 text-sm text-destructive">
                  {initial.designError}
                </p>
              )}
              <ShirtColorTool
                value={activeDesign.shirtColor}
                onChange={(shirtColor) => changeDesign((current) => ({ ...current, shirtColor }))}
              />
              <LogoTool side={side} onLayer={putLayer} />
              <PlacementTool side={side} selectedLayer={selectedLayer} onLayer={putLayer} onRemove={removeSelected} />
              <TextTool
                key={isTextLayer(selectedLayer) ? selectedLayer.id : `new-${side}-${selectedColor.dark ? "dark" : "light"}`}
                side={side}
                selectedLayer={isTextLayer(selectedLayer) ? selectedLayer : null}
                hasLogo={activeDesign.sides[side].some((layer) => layer.kind === "art")}
                darkShirt={selectedColor.dark === true}
                onLayer={putLayer}
              />
              <InkColors request={activeRequest} onRequestChange={handleRequestChange} />
            </CardContent>
          </Card>
        </div>
      </div>
      <SaveDialog
        open={savedOpen}
        onOpenChange={setSavedOpen}
        design={activeDesign}
        quantity={activeRequest.quantity}
        reference={activeRequest.reference}
        returnFocus={saveButtonRef}
      />
    </SiteShell>
  )
}

mountPage(<Editor />)

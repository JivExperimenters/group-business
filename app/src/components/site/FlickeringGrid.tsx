// Adapted from Magic UI's Flickering Grid (MIT): https://magicui.design/docs/components/flickering-grid
import { useCallback, useEffect, useMemo, useRef, type HTMLAttributes } from "react"
import { cn } from "cn"

interface FlickeringGridProps extends HTMLAttributes<HTMLDivElement> {
  squareSize?: number
  gridGap?: number
  flickerChance?: number
  color?: string
  width?: number
  height?: number
  maxOpacity?: number
}

export function FlickeringGrid({
  squareSize = 4,
  gridGap = 6,
  flickerChance = 0.3,
  color = "rgb(0, 0, 0)",
  width,
  height,
  className,
  maxOpacity = 0.3,
  ...props
}: FlickeringGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const memoizedColor = useMemo(() => {
    if (typeof window === "undefined") return "rgba(0, 0, 0,"
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    const ctx = canvas.getContext("2d")
    if (!ctx) return "rgba(255, 0, 0,"
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 1, 1)
    const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data)
    return `rgba(${r}, ${g}, ${b},`
  }, [color])

  const setupCanvas = useCallback((canvas: HTMLCanvasElement, width: number, height: number) => {
    const dpr = window.devicePixelRatio || 1
    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    const cols = Math.ceil(width / (squareSize + gridGap))
    const rows = Math.ceil(height / (squareSize + gridGap))
    const squares = new Float32Array(cols * rows)
    for (let i = 0; i < squares.length; i++) squares[i] = Math.random() * maxOpacity
    return { cols, rows, squares, dpr }
  }, [squareSize, gridGap, maxOpacity])

  const updateSquares = useCallback((squares: Float32Array, deltaTime: number) => {
    for (let i = 0; i < squares.length; i++) {
      if (Math.random() < flickerChance * deltaTime) squares[i] = Math.random() * maxOpacity
    }
  }, [flickerChance, maxOpacity])

  const drawGrid = useCallback((
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    cols: number,
    rows: number,
    squares: Float32Array,
    dpr: number,
  ) => {
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = "transparent"
    ctx.fillRect(0, 0, width, height)
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        ctx.fillStyle = `${memoizedColor}${squares[i * rows + j]})`
        ctx.fillRect(
          i * (squareSize + gridGap) * dpr,
          j * (squareSize + gridGap) * dpr,
          squareSize * dpr,
          squareSize * dpr,
        )
      }
    }
  }, [memoizedColor, squareSize, gridGap])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !container || !ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let animationFrameId: number | null = null
    let gridParams: ReturnType<typeof setupCanvas>
    let isInView = false
    let lastTime: number | null = null

    const draw = () => drawGrid(
      ctx, canvas.width, canvas.height,
      gridParams.cols, gridParams.rows, gridParams.squares, gridParams.dpr,
    )
    const updateCanvasSize = () => {
      gridParams = setupCanvas(canvas, width || container.clientWidth, height || container.clientHeight)
      if (reducedMotion) draw()
    }
    updateCanvasSize()

    const animate = (time: number) => {
      if (!isInView) return
      const deltaTime = lastTime === null ? 0 : (time - lastTime) / 1000
      lastTime = time
      updateSquares(gridParams.squares, deltaTime)
      draw()
      animationFrameId = requestAnimationFrame(animate)
    }

    const resizeObserver = new ResizeObserver(updateCanvasSize)
    resizeObserver.observe(container)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId)
      animationFrameId = null
      lastTime = null
      if (isInView && !reducedMotion) animationFrameId = requestAnimationFrame(animate)
    }, { threshold: 0 })
    intersectionObserver.observe(canvas)

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
    }
  }, [setupCanvas, updateSquares, drawGrid, width, height])

  return (
    <div ref={containerRef} className={cn("h-full w-full", className)} {...props} aria-hidden="true">
      <canvas ref={canvasRef} className="pointer-events-none" />
    </div>
  )
}

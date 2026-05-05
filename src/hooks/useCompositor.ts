import type { ImageState, Position } from '../types'
import { currentTimeStr } from '../utils/time'

const CANVAS_W = 1170
const CANVAS_H = 1560
const SUB_WIDTH_RATIO = 0.28
const SUB_MARGIN = 20
const SUB_RADIUS = 16
const SUB_BORDER = 3

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
): void {
  const ir = img.naturalWidth / img.naturalHeight
  const tr = dw / dh
  let sx, sy, sw, sh
  if (ir > tr) {
    sh = img.naturalHeight
    sw = sh * tr
    sx = (img.naturalWidth - sw) / 2
    sy = 0
  } else {
    sw = img.naturalWidth
    sh = sw / tr
    sx = 0
    sy = (img.naturalHeight - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.lineTo(x + w - rr, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr)
  ctx.lineTo(x + w, y + h - rr)
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h)
  ctx.lineTo(x + rr, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr)
  ctx.lineTo(x, y + rr)
  ctx.quadraticCurveTo(x, y, x + rr, y)
  ctx.closePath()
}

function compose(main: ImageState, sub: ImageState, position: Position): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = CANVAS_W
  canvas.height = CANVAS_H
  const ctx = canvas.getContext('2d')!

  drawCoverImage(ctx, main.image, 0, 0, CANVAS_W, CANVAS_H)

  const subW = Math.round(CANVAS_W * SUB_WIDTH_RATIO)
  const subH = Math.round(subW * (sub.image.naturalHeight / sub.image.naturalWidth))

  const positions: Record<Position, [number, number]> = {
    tl: [SUB_MARGIN, SUB_MARGIN],
    tr: [CANVAS_W - subW - SUB_MARGIN, SUB_MARGIN],
    bl: [SUB_MARGIN, CANVAS_H - subH - SUB_MARGIN],
    br: [CANVAS_W - subW - SUB_MARGIN, CANVAS_H - subH - SUB_MARGIN],
  }
  const [subX, subY] = positions[position]

  ctx.save()
  roundedRectPath(ctx, subX, subY, subW, subH, SUB_RADIUS)
  ctx.clip()
  ctx.drawImage(sub.image, subX, subY, subW, subH)
  ctx.lineWidth = SUB_BORDER
  ctx.strokeStyle = '#ffffff'
  ctx.stroke()
  ctx.restore()

  ctx.fillStyle = '#ffffff'
  ctx.shadowColor = 'rgba(0,0,0,0.4)'
  ctx.shadowBlur = 4
  ctx.shadowOffsetY = 2

  ctx.font = 'bold 24px "Helvetica Neue", Helvetica, sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillText('BeSurreal.', 32, 32)

  ctx.font = '20px "Helvetica Neue", Helvetica, sans-serif'
  ctx.textAlign = 'right'
  ctx.fillText(currentTimeStr(), CANVAS_W - 32, 36)

  return canvas
}

export function download(main: ImageState, sub: ImageState, position: Position): void {
  const canvas = compose(main, sub, position)
  canvas.toBlob(
    async (blob) => {
      if (!blob) return
      const file = new File([blob], 'besurreal.jpg', { type: 'image/jpeg' })
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'BeSurreal.' })
          return
        } catch (e) {
          if (e instanceof Error && e.name === 'AbortError') return
        }
      }
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'besurreal.jpg'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    },
    'image/jpeg',
    0.92,
  )
}

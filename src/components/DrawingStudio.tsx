import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'

type Stroke = { color: string; width: number; points: Array<{ x: number; y: number }> }
const colors = ['#e87978', '#e7a64e', '#67ad91', '#719bd1', '#9679c4', '#453d58']

export function DrawingStudio() {
  const svgRef = useRef<SVGSVGElement>(null)
  const [strokes, setStrokes] = useState<Stroke[]>([])
  const [color, setColor] = useState(colors[0])
  const [width, setWidth] = useState(6)
  const [drawing, setDrawing] = useState(false)

  function getPoint(event: PointerEvent<SVGSVGElement>) {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || !rect.width || !rect.height) return null
    return { x: (event.clientX - rect.left) * 600 / rect.width, y: (event.clientY - rect.top) * 360 / rect.height }
  }
  function start(event: PointerEvent<SVGSVGElement>) {
    const point = getPoint(event)
    if (!point) return
    event.currentTarget.setPointerCapture(event.pointerId)
    setDrawing(true)
    setStrokes((current) => [...current, { color, width, points: [point] }])
  }
  function move(event: PointerEvent<SVGSVGElement>) {
    if (!drawing) return
    const point = getPoint(event)
    if (!point) return
    setStrokes((current) => current.map((stroke, index) => index === current.length - 1 ? { ...stroke, points: [...stroke.points, point] } : stroke))
  }
  function finish() { setDrawing(false) }
  function saveDrawing() {
    const svg = svgRef.current
    if (!svg) return
    const source = new XMLSerializer().serializeToString(svg)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'desen-aventurio.svg'
    link.click()
    URL.revokeObjectURL(url)
  }

  return <main className="app-shell drawing-page">
    <div className="module-intro"><span className="eyebrow">ATELIERUL CREATIV</span><h1>Desenează o lume minunată!</h1><p>Alege culorile și lasă-ți imaginația să călătorească.</p></div>
    <section className="drawing-panel">
      <div className="drawing-tools"><div className="color-tools" aria-label="Alege culoarea">{colors.map((item) => <button key={item} type="button" aria-label={`Culoare ${item}`} aria-pressed={color === item} className={color === item ? 'color-selected' : ''} style={{ backgroundColor: item }} onClick={() => setColor(item)} />)}</div><label className="brush-size">Grosime <input type="range" min="2" max="18" value={width} onChange={(event) => setWidth(Number(event.target.value))} /></label></div>
      <svg ref={svgRef} className="drawing-canvas" viewBox="0 0 600 360" role="img" aria-label="Planșă de desen. Desenează cu degetul sau mouse-ul." onPointerDown={start} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}>
        <rect width="600" height="360" rx="18" fill="#fffdf9" />
        {strokes.map((stroke, index) => <polyline key={index} points={stroke.points.map((point) => `${point.x},${point.y}`).join(' ')} fill="none" stroke={stroke.color} strokeWidth={stroke.width} strokeLinecap="round" strokeLinejoin="round" />)}
      </svg>
      <div className="drawing-actions"><button type="button" className="drawing-secondary" onClick={() => setStrokes((current) => current.slice(0, -1))} disabled={strokes.length === 0}>↶ Înapoi</button><button type="button" className="drawing-secondary" onClick={() => setStrokes([])} disabled={strokes.length === 0}>Curăță planșa</button><button type="button" className="learning-action" onClick={saveDrawing} disabled={strokes.length === 0}>Salvează desenul ↓</button></div>
    </section>
  </main>
}

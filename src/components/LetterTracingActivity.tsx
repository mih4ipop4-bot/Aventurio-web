import { useRef, useState } from 'react'
import { advanceTrace, LETTER_L_PATH, type TracePoint } from '../domain/tracing'

const GUIDE = 'M 105 55 L 105 245 L 215 245'

export function LetterTracingActivity() {
  const [points, setPoints] = useState<TracePoint[]>([])
  const [progress, setProgress] = useState(0)
  const [complete, setComplete] = useState(false)
  const [hint, setHint] = useState('Pornește de sus și urmărește linia punctată.')
  const svgRef = useRef<SVGSVGElement>(null)
  const drawing = useRef(false)

  function localPoint(event: React.PointerEvent<SVGSVGElement>): TracePoint | null {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return null
    return { x: (event.clientX - rect.left) * 300 / rect.width, y: (event.clientY - rect.top) * 300 / rect.height }
  }

  function begin(event: React.PointerEvent<SVGSVGElement>) {
    if (complete) return
    const point = localPoint(event)
    if (!point) return
    if (Math.hypot(point.x - LETTER_L_PATH[0].x, point.y - LETTER_L_PATH[0].y) > 28) {
      setHint('Începe chiar de la punctul verde, în partea de sus.')
      return
    }
    drawing.current = true
    event.currentTarget.setPointerCapture(event.pointerId)
    setPoints([point])
    const result = advanceTrace(point, LETTER_L_PATH, 0)
    setProgress(result.progress)
    setHint(result.accepted ? 'Foarte bine! Continuă pe traseu.' : 'Atinge începutul liniei, sus.')
  }

  function move(event: React.PointerEvent<SVGSVGElement>) {
    if (!drawing.current || complete) return
    const point = localPoint(event)
    if (!point) return
    const result = advanceTrace(point, LETTER_L_PATH, progress)
    if (result.accepted) {
      setPoints((current) => [...current, point])
      setProgress(result.progress)
      if (result.complete) {
        setComplete(true)
        setHint('Bravo! Ai urmărit corect litera L!')
      } else setHint('Excelent! Continuă încet pe linie.')
    } else {
      setHint('Rămâi aproape de linia punctată și urmează-i direcția.')
    }
  }

  function end() { drawing.current = false }

  function reset() {
    drawing.current = false
    setPoints([])
    setProgress(0)
    setComplete(false)
    setHint('Pornește de sus și urmărește linia punctată.')
  }

  const drawnPath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ')
  return <section className="learning-card tracing-card" aria-labelledby="trace-title">
    <div className="learning-card-heading"><div><span className="eyebrow">LITERE • EXERCIȚIU 1</span><h2 id="trace-title">Urmărește litera L</h2></div><span className="learning-icon">✍️</span></div>
    <p className="learning-description">Așază degetul la punctul verde și urmărește linia punctată până la capăt.</p>
    <div className="trace-progress" role="progressbar" aria-label="Progresul trasării" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}><span style={{ width: `${Math.round(progress * 100)}%` }} /></div>
    <svg ref={svgRef} className="trace-board" viewBox="0 0 300 300" role="img" aria-label="Traseul punctat al literei L" onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
      <path d={GUIDE} className="trace-guide" />
      <path d={drawnPath} className="trace-ink" />
      <circle cx="105" cy="55" r="13" className="trace-start" />
      <circle cx="105" cy="55" r="4" fill="white" />
      <circle cx="215" cy="245" r="10" className="trace-end" />
    </svg>
    <div className="trace-feedback" aria-live="polite">{complete ? '🎉' : '💡'} {hint}</div>
    <button type="button" className="learning-action" onClick={reset}>↻ Încearcă din nou</button>
  </section>
}

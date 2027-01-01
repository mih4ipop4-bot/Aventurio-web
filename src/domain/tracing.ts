export type TracePoint = { x: number; y: number }
export type TraceResult = { progress: number; accepted: boolean; complete: boolean }

function projectOnSegment(point: TracePoint, start: TracePoint, end: TracePoint) {
  const dx = end.x - start.x
  const dy = end.y - start.y
  const lengthSquared = dx * dx + dy * dy
  const t = lengthSquared === 0 ? 0 : Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared))
  const projected = { x: start.x + t * dx, y: start.y + t * dy }
  return { distance: Math.hypot(point.x - projected.x, point.y - projected.y), t }
}

/** Accepts points only near the next part of the guide and never moves progress backwards. */
export function advanceTrace(
  point: TracePoint,
  path: ReadonlyArray<TracePoint>,
  currentProgress: number,
  tolerance = 24
): TraceResult {
  if (path.length < 2 || !Number.isFinite(point.x) || !Number.isFinite(point.y)) {
    return { progress: currentProgress, accepted: false, complete: false }
  }
  const segmentCount = path.length - 1
  const currentPosition = Math.max(0, Math.min(1, currentProgress)) * segmentCount
  const firstSegment = Math.max(0, Math.floor(currentPosition) - 1)
  const lastSegment = Math.min(segmentCount - 1, Math.floor(currentPosition) + 1)
  let best: { distance: number; position: number } | null = null

  for (let index = firstSegment; index <= lastSegment; index += 1) {
    const projection = projectOnSegment(point, path[index], path[index + 1])
    const position = (index + projection.t) / segmentCount
    if (position + 0.035 < currentProgress) continue
    if (!best || projection.distance < best.distance) best = { distance: projection.distance, position }
  }

  if (!best || best.distance > tolerance || best.position > currentProgress + 0.18) {
    return { progress: currentProgress, accepted: false, complete: false }
  }
  const progress = Math.max(currentProgress, best.position)
  return { progress, accepted: true, complete: progress >= 0.94 }
}

/**
 * Samples a fast pointer movement into short steps so touch devices cannot
 * skip too much of a horizontal, vertical, or diagonal guide between events.
 */
export function advanceTraceSegment(
  from: TracePoint,
  to: TracePoint,
  path: ReadonlyArray<TracePoint>,
  currentProgress: number,
  tolerance = 24,
  maxStep = 8
): TraceResult {
  const distance = Math.hypot(to.x - from.x, to.y - from.y)
  if (!Number.isFinite(distance) || maxStep <= 0) {
    return { progress: currentProgress, accepted: false, complete: false }
  }
  const steps = Math.max(1, Math.min(300, Math.ceil(distance / maxStep)))
  let progress = currentProgress

  for (let index = 1; index <= steps; index += 1) {
    const ratio = index / steps
    const sample = {
      x: from.x + (to.x - from.x) * ratio,
      y: from.y + (to.y - from.y) * ratio
    }
    const result = advanceTrace(sample, path, progress, tolerance)
    if (!result.accepted) {
      return { progress: currentProgress, accepted: false, complete: false }
    }
    progress = result.progress
    if (result.complete) return result
  }

  return { progress, accepted: true, complete: progress >= 0.94 }
}

export const LETTER_L_PATH: ReadonlyArray<TracePoint> = [
  { x: 105, y: 55 },
  { x: 105, y: 245 },
  { x: 215, y: 245 }
]

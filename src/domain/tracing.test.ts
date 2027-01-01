import { describe, expect, it } from 'vitest'
import { advanceTrace, advanceTraceSegment, LETTER_L_PATH } from './tracing'

describe('guided letter tracing validation', () => {
  it('accepts a point near the beginning of the letter path', () => {
    const result = advanceTrace({ x: 106, y: 58 }, LETTER_L_PATH, 0)
    expect(result.accepted).toBe(true)
    expect(result.progress).toBeGreaterThan(0)
  })

  it('rejects arbitrary swipes away from the guide', () => {
    const result = advanceTrace({ x: 280, y: 30 }, LETTER_L_PATH, 0)
    expect(result.accepted).toBe(false)
    expect(result.complete).toBe(false)
    expect(result.progress).toBe(0)
  })

  it('does not complete the letter from a single jump to the end', () => {
    const result = advanceTrace({ x: 215, y: 245 }, LETTER_L_PATH, 0)
    expect(result.complete).toBe(false)
    expect(result.progress).toBe(0)
  })

  it('requires progress along the ordered path to complete', () => {
    let progress = 0
    for (let y = 55; y <= 245; y += 12) {
      progress = advanceTrace({ x: 105, y }, LETTER_L_PATH, progress).progress
    }
    for (let x = 105; x <= 215; x += 8) {
      const result = advanceTrace({ x, y: 245 }, LETTER_L_PATH, progress)
      progress = result.progress
    }
    expect(progress).toBeGreaterThanOrEqual(0.94)
  })

  it('samples a fast vertical movement instead of losing the guide', () => {
    const path = [{ x: 100, y: 40 }, { x: 100, y: 260 }]
    const result = advanceTraceSegment(path[0], path[1], path, 0, 27, 8)
    expect(result.accepted).toBe(true)
    expect(result.complete).toBe(true)
  })

  it('samples a fast horizontal movement instead of losing the guide', () => {
    const path = [{ x: 40, y: 150 }, { x: 260, y: 150 }]
    const result = advanceTraceSegment(path[0], path[1], path, 0, 27, 8)
    expect(result.accepted).toBe(true)
    expect(result.complete).toBe(true)
  })

  it('still rejects a fast movement that leaves the guide', () => {
    const path = [{ x: 40, y: 150 }, { x: 260, y: 150 }]
    const result = advanceTraceSegment(path[0], { x: 260, y: 210 }, path, 0, 27, 8)
    expect(result.accepted).toBe(false)
    expect(result.progress).toBe(0)
  })
})

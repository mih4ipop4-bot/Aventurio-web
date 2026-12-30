import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { OfflineIndicator } from './OfflineIndicator'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('offline indicator', () => {
  it('announces offline state when the connection is unavailable', () => {
    vi.stubGlobal('navigator', { onLine: false })
    render(<OfflineIndicator />)
    expect(screen.getByRole('status')).toHaveTextContent(/offline/i)
  })
})

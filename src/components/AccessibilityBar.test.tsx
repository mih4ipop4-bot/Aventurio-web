import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { AccessibilityBar } from './AccessibilityBar'
import { useAppStore } from '../state/useAppStore'
import i18n from '../i18n'

describe('accessibility switches (phase 1)', () => {
  beforeEach(async () => {
    localStorage.clear()
    useAppStore.setState({ quietMode: false, noTimer: false, dyslexiaFriendly: false, soundEnabled: true, voiceEnabled: true, language: 'ro' })
    await i18n.changeLanguage('ro')
  })
  it('quiet mode silences sound and voice, and restores them', () => {
    render(<AccessibilityBar />)
    fireEvent.click(screen.getByRole('button', { name: /Liniște/ }))
    expect(useAppStore.getState().quietMode).toBe(true)
    expect(useAppStore.getState().soundEnabled).toBe(false)
    expect(useAppStore.getState().voiceEnabled).toBe(false)
    fireEvent.click(screen.getByRole('button', { name: /Liniște/ }))
    expect(useAppStore.getState().soundEnabled).toBe(true)
    expect(useAppStore.getState().voiceEnabled).toBe(true)
  })
  it('no-timer and easy-reading toggles persist in the store', () => {
    render(<AccessibilityBar />)
    fireEvent.click(screen.getByRole('button', { name: /Fără cronometru/ }))
    fireEvent.click(screen.getByRole('button', { name: /Citire ușoară/ }))
    expect(useAppStore.getState().noTimer).toBe(true)
    expect(useAppStore.getState().dyslexiaFriendly).toBe(true)
    const persisted = JSON.parse(localStorage.getItem('aventurio-ui-preferences') ?? '{}')
    expect(persisted.state.noTimer).toBe(true)
    expect(persisted.state.dyslexiaFriendly).toBe(true)
  })
})

export function playUiSound(enabled: boolean, kind: 'success' | 'tap' = 'success'): void {
  if (!enabled || typeof window === 'undefined' || typeof window.AudioContext === 'undefined') return
  try {
    const context = new window.AudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    const now = context.currentTime
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(kind === 'success' ? 660 : 440, now)
    if (kind === 'success') oscillator.frequency.setValueAtTime(880, now + 0.09)
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'success' ? 0.19 : 0.1))
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(now)
    oscillator.stop(now + (kind === 'success' ? 0.2 : 0.11))
    oscillator.onended = () => { void context.close() }
  } catch {
    // Audio is an optional enhancement; the activity remains fully usable without it.
  }
}

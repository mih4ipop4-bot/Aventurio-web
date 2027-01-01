import { useCallback, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { gentleOptions, hintVisible, initialGentleState, recordGentleAnswer, type GentleState } from '../domain/gentleDifficulty'

/** Shared gentle-difficulty hook for answer-based activities. */
export function useGentleDifficulty() {
  const [state, setState] = useState<GentleState>(initialGentleState)
  const record = useCallback((correct: boolean) => {
    setState((previous) => recordGentleAnswer(previous, correct))
  }, [])
  const options = useCallback(
    <T,>(all: T[], correct: T) => gentleOptions(all, correct, state),
    [state]
  )
  return { state, record, options, hint: hintVisible(state) }
}

export function GentleHint({ en: enProp, text }: { en?: boolean; text?: string }) {
  const { i18n } = useTranslation()
  const en = enProp ?? i18n.resolvedLanguage?.startsWith('en') ?? false
  return (
    <p className="gentle-hint" role="status">
      💡 {text ?? (en ? 'Hint: look carefully, you can do it! One option went away to help you.' : 'Indiciu: privește cu atenție, poți! O variantă a dispărut ca să te ajute.')}
    </p>
  )
}

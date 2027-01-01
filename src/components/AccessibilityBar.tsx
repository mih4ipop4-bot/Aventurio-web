import { useTranslation } from 'react-i18next'
import { useAppStore } from '../state/useAppStore'

/**
 * Visible accessibility switches (platform phase 1): quiet mode, no timer
 * and dyslexia-friendly reading. Deliberately NOT buried in the parent
 * area — a child or parent can reach them from every page. Persisted
 * locally per device through the app store.
 */
export function AccessibilityBar() {
  const { t } = useTranslation()
  const quietMode = useAppStore((s) => s.quietMode)
  const noTimer = useAppStore((s) => s.noTimer)
  const dyslexiaFriendly = useAppStore((s) => s.dyslexiaFriendly)
  const setQuietMode = useAppStore((s) => s.setQuietMode)
  const setNoTimer = useAppStore((s) => s.setNoTimer)
  const setDyslexiaFriendly = useAppStore((s) => s.setDyslexiaFriendly)
  const toggles = [
    { key: 'quiet', icon: '🤫', label: t('accessibility.quiet'), value: quietMode, set: setQuietMode },
    { key: 'noTimer', icon: '🕊️', label: t('accessibility.noTimer'), value: noTimer, set: setNoTimer },
    { key: 'dyslexia', icon: '🔤', label: t('accessibility.dyslexia'), value: dyslexiaFriendly, set: setDyslexiaFriendly }
  ]
  return (
    <details className="accessibility-settings app-shell">
      <summary aria-label={t('accessibility.label')}>⚙️ {t('accessibility.settings', 'Setări')}</summary>
      <div className="accessibility-bar" role="group" aria-label={t('accessibility.label')}>
      {toggles.map((toggle) => (
        <button
          key={toggle.key}
          type="button"
          className={toggle.value ? 'selected' : ''}
          aria-pressed={toggle.value}
          onClick={() => toggle.set(!toggle.value)}
        >
          <span aria-hidden="true">{toggle.icon}</span> {toggle.label}
        </button>
      ))}
      </div>
    </details>
  )
}

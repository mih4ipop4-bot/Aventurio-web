import { useEffect, useState } from 'react'

export function OfflineIndicator() {
  const [online, setOnline] = useState(() => typeof navigator === 'undefined' ? true : navigator.onLine)

  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  return online ? null : <span className="offline-indicator" role="status" aria-live="polite">Offline • datele locale sunt disponibile</span>
}

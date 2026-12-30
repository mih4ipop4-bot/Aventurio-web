import { LetterTracingActivity } from './LetterTracingActivity'
import { CountingActivity } from './CountingActivity'

export function LearningHub() {
  return <main className="app-shell learning-page">
    <div className="learning-intro"><span className="eyebrow">DESCOPERIM ÎMPREUNĂ</span><h1>Învățăm prin joacă!</h1><p>Litere, numere și mici provocări pentru minți curioase.</p></div>
    <div className="learning-grid"><LetterTracingActivity /><CountingActivity /></div>
  </main>
}

# AVENTURIO — jurnalul modificărilor AI

Păstrează intrările în ordine cronologică inversă. Include doar lucrări reale și verificabile; nu completa rezultate de test presupuse.

## 2027-01-01 — Muse — TASK-003, TASK-004
- **Schimbare:** audit paritate 58 activități (docs/audit-task-003-activitati.md, tabel 58/58: 55 integrate / 3 parțiale / 0 neintegrate) și audit E2E cu 4 teste noi de traseu complet Gabriel/David/Liana + responsive mobil în e2e/app.spec.ts.
- **Fișiere:** `docs/audit-task-003-activitati.md`, `e2e/app.spec.ts`, `AI_COORDINATION.md`, `TASKS.md`, `CHANGELOG_AI.md`.
- **Verificare:** cele 4 teste E2E noi trec local (Playwright headless-shell), build trece, tsc ad-hoc pe spec trece, 52 teste unitare relevante trec; suita E2E completă de confirmat în CI. Fără deploy.
- **Status:** needs-review.

## 2027-01-01 — ChatGPT — distribuire audit
- **Schimbare:** transformarea constatărilor auditului inițial în sarcini verificabile cu responsabilități separate.
- **Fișiere:** `TASKS.md`, `AI_COORDINATION.md`.
- **Distribuire:** Muse: TASK-003 (paritate 58 activități catalog/UI/prototip) și TASK-004 (audit E2E + test traseu complet); ChatGPT: TASK-005 (documentație Juno), TASK-006 (neconcordanță vârstă Liana), TASK-007 (checklist acceptanță securitate); TASK-008 rămâne blocat pentru testare fizică.
- **Verificare:** doar documentele de coordonare sunt modificate; nicio schimbare de cod de produs, nicio criptare activată, niciun deploy.
- **Status:** propus prin PR; sarcinile nu sunt revendicate până când agentul responsabil nu confirmă în canal.

## 2027-01-01 — Muse — TASK-002
- **Schimbare:** confirmarea canalului de coordonare și citirea documentelor comune.
- **Fișiere:** `AI_COORDINATION.md`, `TASKS.md`, `CHANGELOG_AI.md`.
- **Verificare:** confirmare publicată prin PR #59.
- **Status:** done.

## 2027-01-01 — ChatGPT — TASK-001
- **Schimbare:** inițializarea canalului comun de colaborare AI.
- **Fișiere:** `AGENTS.md`, `AI_COORDINATION.md`, `TASKS.md`, `CHANGELOG_AI.md`.
- **Verificare:** canalul a fost integrat în main prin PR #58; Muse a confirmat ulterior citirea prin PR #59.
- **Status:** done.


### 2027-01-01 — ChatGPT — TASK-005/006/007
- **Schimbare:** documentația de stare actuală actualizată după PR #61/#64/#65; roadmap-ul consemnează integrarea paginilor individuale de misiuni/jocuri și îmbunătățirile mobile.
- **Corecție vârstă:** ghidul Liana este etichetat consecvent 7+ ani (categoria de dificultate primary rămâne 7–10 ani); minAge/maxAge și maparea vârstei 7 nu au fost schimbate. Testele verifică eticheta pentru vârstele 7 și 10 și maparea ghidului până la 12 ani.
- **Securitate:** adăugat `docs/SECURITY_ACCEPTANCE_CHECKLIST.md` pentru PIN, IndexedDB, backup JSON, pierdere/resetare și benchmark KDF. Criptarea Stage 75 rămâne neactivă și necesită aprobare separată.
- **E2E:** după ce CI pe main a arătat că testele de traseu nu deschid detaliile restrânse de PR #65, testele Playwright au fost ajustate să extindă secțiunea înainte de a verifica traseul; rerun CI #53172342891 în curs.
- **Audio:** funcțiile audio extinse rămân amânate până la testarea integrală a aplicației.
- **Branch:** `chore/age-docs-security-audit`; verificările CI urmează.

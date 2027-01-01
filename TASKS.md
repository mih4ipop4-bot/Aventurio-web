# AVENTURIO — sarcini pentru agenții AI

Acesta este registrul sarcinilor. Nu începe o sarcină marcată ca revendicată de alt agent. Actualizează statusul și adaugă dovezi la finalizare.

## Statusuri
- `todo` — nealocată
- `claimed` — revendicată, în lucru
- `blocked` — blocată; motivul trebuie notat
- `needs-review` — implementată, așteaptă revizie
- `done` — verificată și închisă

## Backlog

| ID | Prioritate | Sarcină | Responsabil | Status | Dovezi / note |
|---|---|---|---|---|---|
| TASK-001 | P1 | Adăugarea canalului de colaborare AI și a regulilor comune | ChatGPT | done | PR #58 merged în main; CI verificat la momentul integrării |
| TASK-002 | P1 | Confirmarea că Muse citește și actualizează fișierele de coordonare | Muse | done | Confirmare explicită prin PR #59 |
| TASK-003 | P1 | Audit de paritate pentru cele 58 de activități: catalog, componente UI, rute, acces real și diferențe față de prototip | Muse | done | Raport docs/audit-task-003-activitati.md: tabel 58/58, 55 integrate / 3 parțiale / 0 neintegrate; parțiale = mini-memory-3-4, ro-letters-tracing-5-6, forest-patterns-5-6 (componente legacy, ID-uri generice) |
| TASK-004 | P1 | Audit E2E pentru ghizi, profiluri, vârste, misiuni și responsive; adăugarea unui test de traseu complet | Muse | done | 4 teste E2E noi în e2e/app.spec.ts (traseu complet Gabriel/David/Liana + mobil 360px fără overflow), trecute local; 52 teste unitare relevante trecute; suita E2E completă de confirmat în CI |
| TASK-005 | P1 | Alinierea documentației la implementarea actuală Juno și la inventarul real de activități | ChatGPT | needs-review | Verifică DEVELOPMENT_PLAN.md, DEVELOPMENT_ROADMAP.md și documentele de produs; actualizează numai afirmațiile contrazise de main, cu referințe la fișiere/cod |
| TASK-006 | P2 | Rezolvarea neconcordanței de vârstă pentru Liana (minAge 7 versus eticheta „8+ ani”) | ChatGPT | needs-review | Decide și aplică o singură regulă coerentă în model, etichete, filtrare, catalog și teste; nu schimba repartizarea fără verificarea efectelor |
| TASK-007 | P1 | Plan de acceptanță pentru protecția datelor locale, backup și testare pe dispozitive fizice | ChatGPT | needs-review | Livrabil: checklist verificabil pentru PIN, IndexedDB, backup JSON, pierdere/resetare dispozitiv și benchmark KDF; nu activa criptarea și nu schimba arhitectura fără aprobarea utilizatorului |
| TASK-008 | P2 | Testare de acceptanță pe Android fizic și browser(e) suplimentare | Utilizator + ChatGPT pentru checklist | blocked | Necesită dispozitive/browser reale și raport de test; CI Chromium nu substituie testarea fizică |

- **Actualizare 2027-01-01:** TASK-003/004 integrate prin PR #61 (CI PR verde); TASK-005/006/007 livrabile în PR-ul curent, în așteptarea CI și reviziei.

## Criterii comune de închidere
- Fiecare sarcină are branch dedicat și PR; nu se lucrează direct pe `main`.
- Atașează dovezi concrete: fișiere, commit/PR, teste executate și link către run CI.
- `done` se folosește numai după verificare; pentru audituri, raportul trebuie să includă acoperirea și limitele.
- Nu se declară activitate „integrată” doar pentru că există în catalog; trebuie verificată legătura cu interfața și ruta efectivă.
- Nu se face deploy public fără solicitarea explicită a utilizatorului.

## Reguli de adăugare
- Folosește ID-uri unice, în ordine crescătoare.
- O sarcină trebuie să aibă rezultat verificabil și criterii de acceptare.
- Nu atribui simultan aceeași sarcină ambilor agenți fără a delimita clar zonele.
- Sarcinile de produs/arhitectură care necesită aprobare rămân în așteptare până la aprobarea utilizatorului.

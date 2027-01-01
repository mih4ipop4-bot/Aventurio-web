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
| TASK-001 | P1 | Adăugarea canalului de colaborare AI și a regulilor comune | ChatGPT | done | PR #58 merged în main (da2bc4f), CI verde |
| TASK-002 | P1 | Confirmarea că Muse citește și actualizează fișierele de coordonare | Muse | done | Muse a citit AGENTS.md, AI_COORDINATION.md, TASKS.md, CHANGELOG_AI.md și publică acest handoff prin PR |
| TASK-003 | P2 | Audit al activităților Juno: diferența dintre prototip și funcționalitățile integrate în aplicația principală | ChatGPT + Muse, coordonat | todo | Inventar cu dovezi din cod și teste |
| TASK-004 | P2 | Audit al testelor E2E pentru traseele pe vârste/ghizi și comportamentul responsive | Muse | todo | Raport cu teste și rezultate CI |

## Reguli de adăugare
- Folosește ID-uri unice, în ordine crescătoare.
- O sarcină trebuie să aibă rezultat verificabil și criterii de acceptare.
- Nu atribui simultan aceeași sarcină ambilor agenți fără a delimita clar zonele.
- Sarcinile de produs/arhitectură care necesită aprobare rămân în așteptare până la aprobarea utilizatorului.

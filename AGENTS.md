# AVENTURIO — reguli pentru agenții AI

Acest fișier este punctul de intrare obligatoriu pentru Muse, ChatGPT și orice alt agent AI care lucrează în repository.

## Înainte de orice modificare
1. Citește acest fișier și `AI_COORDINATION.md`.
2. Citește `TASKS.md` și ultimele intrări din `CHANGELOG_AI.md`.
3. Verifică branch-ul, commit-ul de bază, starea GitHub Actions și PR-urile deschise.
4. Verifică instrucțiunile locale suplimentare (`AGENTS.md` din subdirectoare, dacă există) și documentația relevantă.
5. Nu presupune că o sarcină este încă valabilă doar pentru că apare în documente; verifică starea actuală a codului și a issue-urilor/PR-urilor.

## Roluri
- **Muse — implementare:** preia sarcini de implementare sau investigare alocate explicit; lucrează pe branch dedicat; adaugă teste; raportează fișierele schimbate, commit-ul, testele executate și problemele rămase.
- **ChatGPT — coordonare și revizie:** clarifică cerințele, împarte lucrările în sarcini verificabile, inspectează schimbările și rezultatele CI, identifică regresii și actualizează jurnalul de coordonare. Poate implementa separat când sarcina îi este atribuită.
- **Utilizatorul — decizii de produs:** aprobă schimbările de arhitectură și deciziile de produs care cer aprobare. Nu se inventează aprobări.

## Reguli de lucru
- Nu lucra direct pe `main`; folosește branch dedicat și PR.
- Nu modifica fișiere pe care alt agent le-a revendicat în `AI_COORDINATION.md` fără handoff explicit.
- Înainte de a începe, revendică sarcina în `AI_COORDINATION.md` cu agent, branch, scop și fișiere/zone estimate.
- Dacă apare conflict, schimbare de cerință sau blocaj, oprește modificările afectate și notează-l în canal.
- Păstrează modificările mici și focalizate. Nu rescrie sau formata fișiere fără legătură.
- Nu adăuga dependențe, servicii plătite, colectare de date sau permisiuni noi fără justificare și aprobare.
- Nu introduce secrete, tokenuri, parole, chei private sau date personale în repository, issue-uri, loguri ori benchmark-uri.
- Nu considera prototipurile drept funcționalități integrate în aplicația principală fără verificarea codului.
- Nu declara un test trecut dacă nu a fost executat și nu raporta CI ca verde fără run-ul verificat.
- Nu face deploy public decât la solicitarea/decizia explicită de release.
- Integrarea în `main` este permisă numai după ce toate verificările obligatorii ale PR-ului au trecut și nu există conflicte; respectă politica de merge a repository-ului.

## Format de predare
La finalul unei sarcini, actualizează `AI_COORDINATION.md` și `CHANGELOG_AI.md` cu:
- status: done / blocked / needs-review;
- branch și commit/PR;
- rezumatul modificărilor și fișierele atinse;
- comenzi și teste efectiv executate, cu rezultate;
- verificări CI (link/run ID);
- riscuri, limitări și următorul pas.

## Prioritate
În caz de contradicție, prevalează cerințele explicite ale utilizatorului, apoi instrucțiunile de securitate ale repository-ului, apoi acest fișier, apoi planurile și notițele mai vechi.

# Securitate AVENTURIO

## Checklist de acceptanță
Pentru testele practice ale PIN-ului, IndexedDB, backupului JSON, scenariilor de pierdere/resetare și benchmarkului KDF, consultă [docs/SECURITY_ACCEPTANCE_CHECKLIST.md](docs/SECURITY_ACCEPTANCE_CHECKLIST.md). Checklistul nu activează criptarea și nu înlocuiește aprobarea separată a unei implementări.

## Raportarea problemelor
Pentru o problemă de securitate, nu publicați date personale ale copiilor sau detalii exploatabile într-un issue public. Contactați administratorul repository-ului prin canal privat GitHub.

## Principii
- Datele profilurilor și progresului rămân local în IndexedDB.
- Nu sunt incluse conturi, sincronizare cloud sau chat.
- Nu există reclame în versiunea inițială.
- Dependențele și build-ul sunt verificate prin GitHub Actions.

## Limitări cunoscute
- Zona părinților are un PIN local PBKDF2 pentru a descuraja accesul accidental. PIN-ul nu este autentificare securizată și nu criptează profilurile sau progresul din IndexedDB.
- Resetarea PIN-ului se face din zona părinților după deblocare; dacă PIN-ul este uitat, ștergerea datelor locale poate duce la pierderea profilurilor și progresului.
- Datele locale pot fi pierdute la ștergerea datelor browserului, resetarea dispozitivului sau dezinstalarea mediului PWA. Funcția de backup exportă un JSON necriptat; acesta poate conține prenumele, vârstele și progresul copiilor, dar nu include PIN-ul. Utilizatorul trebuie să protejeze fișierul și destinația în care îl păstrează.
- Limita de timp se bazează pe timpul cât aplicația este vizibilă și nu este un control parental la nivel de sistem de operare. Dacă stocarea locală a browserului este blocată sau indisponibilă, limita este urmărită doar în memoria filei curente și nu poate fi păstrată după reîncărcare ori sincronizată între file.
- Preferințele interfeței folosesc un fallback în memoria filei dacă localStorage nu poate fi accesat. În această situație, modificările rămân disponibile în fila curentă, dar nu pot fi garantate după reîncărcare sau închiderea filei.
- Lectura vocală folosește API-ul de sinteză vocală al dispozitivului; unele voci pot necesita conexiune, în funcție de sistem.
- Aplicația nu trebuie să colecteze sau să afișeze informații sensibile despre copii.

## Starea verificărilor pentru AVENTURIO 2.0
- [x] Audit automat npm pentru toate dependențele și dependențele de producție; ultima rulare CI a trecut.
- [x] Revizuirea documentației privind PIN-ul local, backupul necriptat și stocarea locală.
- [x] Teste automate Chromium pentru reîncărcare offline, progres și recuperarea proiectelor creative.
- [x] Publicarea este restricționată la ramura `main`, inclusiv pentru declanșarea manuală.
- [ ] Testare PWA pe Android și desktop fizic; nu poate fi certificată de CI în cloud.
- [ ] Testare manuală a restaurării după închiderea și redeschiderea browserului pe dispozitive reale.

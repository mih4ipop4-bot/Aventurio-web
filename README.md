# AVENTURIO 2.0

**Lumea Aventurilor și a Cunoașterii** — platformă educațională PWA, bilingvă română–engleză, pentru copii cu vârste între 3 și 12 ani.

## Ce include

- **Patru trasee pe vârste:** 3–4, 5–6, 7–10 și 11–12 ani, cu 32 de niveluri și provocări educaționale bilingve.
- **Învățare:** alfabet românesc complet (Ă, Â, Î, Ș, Ț), trasare cu verificarea traseului, cifre, numărare, vocabular, matematică, citire și înțelegerea textului, științe și geografie.
- **Jocuri:** memorie, recunoașterea tiparelor, logică și Detectivul de cuvinte, cu dificultate adaptată vârstei.
- **Lumea Aventurilor:** misiuni interactive cu răspunsuri, feedback, reluare și progres separat pentru fiecare copil.
- **Povești interactive:** alegeri cu consecințe și teme despre natură, știință și responsabilitate.
- **Atelier creativ:** desen liber, misiuni ghidate, proiecte salvate local și export SVG.
- **Colțul Credinței:** conținut pentru copii.
- **Zona părinților:** profiluri multiple, raport de progres pe categorii, scoruri și stele, PIN local, limită zilnică de utilizare și backup/restaurare JSON.

## Offline și confidențialitate

- Aplicația este proiectată offline-first; după instalarea cache-ului PWA, modulele și resursele cache-uite pot fi folosite fără conexiune.
- Profilurile și progresul sunt păstrate local în IndexedDB; preferințele și proiectele creative folosesc stocare locală în browser.
- Nu sunt incluse conturi, sincronizare cloud, chat public sau publicitate.
- Nu se transmit profilurile sau progresul către un serviciu cloud în această versiune.
- PIN-ul parental este o barieră împotriva accesului accidental, nu autentificare securizată și nu criptează datele locale.
- Backup-ul JSON nu este criptat și poate conține prenumele, vârstele și progresul copiilor. Păstrează fișierul într-un loc sigur.
- Ștergerea datelor browserului, resetarea dispozitivului sau pierderea profilului browserului poate elimina datele locale.
- Limita de timp este aplicată în aplicație și nu înlocuiește controalele parentale ale sistemului de operare.
- Lectura vocală folosește motorul de sinteză al dispozitivului; disponibilitatea offline depinde de vocile instalate.

Citește [PRIVACY.md](./PRIVACY.md) și [SECURITY.md](./SECURITY.md).

## Tehnologii

React 19, TypeScript, Vite, Tailwind CSS, React Router, Zustand, Dexie/IndexedDB, Zod, i18next, vite-plugin-pwa, Vitest, Testing Library și Playwright.

## Cerințe

- Node.js 22
- npm

## Comenzi

- `npm install` — instalează dependențele.
- `npm run dev` — pornește serverul local.
- `npm run typecheck` — verifică TypeScript.
- `npm test -- --run` — execută testele unitare.
- `npm run test:e2e` — execută testele browser Playwright.
- `npm run build` — construiește versiunea de producție.
- `npm run verify:pwa` — verifică manifestul, iconurile și căile PWA.
- `npm run preview` — previzualizează build-ul de producție.

## Ramuri

- `main` — cod stabil și integrat.
- `aventurio-development` — ramură de dezvoltare.

## Documentație

- [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) — etape, decizii și verificări.
- [DEPLOYMENT.md](./DEPLOYMENT.md) — publicare GitHub Pages.
- [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md) — verificările lansării 2.0.

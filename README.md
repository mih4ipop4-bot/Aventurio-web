# AVENTURIO

**Lumea Aventurilor și a Cunoașterii** — platformă educațională PWA pentru copii cu vârste între 3 și 12 ani.

## Ce include versiunea curentă
- Pagina principală cu personajele David, Liana și Gabriel.
- Lumea Aventurilor cu 12 provocări interactive, adaptate vârstei, și progres separat pentru fiecare profil.
- Bibliotecă de jocuri: memorie, recunoașterea tiparelor și provocări de logică.
- Activități educaționale: trasarea întregului alfabet românesc (inclusiv Ă, Â, Î, Ș, Ț), cifre 0–9, numărare 1–10, vocabular română–engleză și logică.
- Filtrare a lecțiilor pe grupe de vârstă: 3–4, 5–6, 7–10 și 11–12 ani.\n- Bibliotecă de vocabular română–engleză, logică și exerciții de numărare până la 10.
- Atelier creativ pentru desen și salvarea lucrării în format SVG.
- Poveste interactivă cu alegeri.
- Colțul credinței cu rugăciune scurtă și valori.
- Zonă pentru părinți: PIN local, creare/editare/ștergere profiluri, raport de progres cu activități, date și stele în funcție de scor, backup/restaurare JSON offline, preferințe, mișcare redusă și limită zilnică de utilizare.
- Interfață responsive, suport română/engleză în modulele principale, feedback sonor offline opțional, lectură vocală prin motorul dispozitivului și bază PWA offline-first.

## Principii de siguranță și confidențialitate
- Profilurile și progresul sunt păstrate local în IndexedDB.
- Fără chat public, fără publicitate în versiunea inițială și fără sincronizare cloud.
- Zona părinților nu este autentificare securizată și nu protejează împotriva unei persoane care are deja acces la dispozitiv.
- Ștergerea datelor browserului poate elimina profilurile și progresul.

Citește [PRIVACY.md](./PRIVACY.md) și [SECURITY.md](./SECURITY.md).

## Stack
React, TypeScript, Vite, Tailwind CSS, React Router, Zustand, Dexie/IndexedDB, Zod, i18next, vite-plugin-pwa, Vitest și Testing Library.

## Cerințe
- Node.js 22
- npm

## Comenzi
- `npm install` — instalează dependențele.
- `npm run dev` — pornește serverul local.
- `npm run typecheck` — verifică TypeScript.
- `npm test -- --run` — execută testele automate.
- `npm run build` — construiește versiunea de producție.
- `npm run preview` — previzualizează build-ul de producție.

## Ramuri
- `main` — bază stabilă.
- `aventurio-development` — dezvoltare activă.

## Documentație de dezvoltare
Consultă [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) pentru etape, decizii și verificări.


Recent learning expansion: arithmetic practice and short bilingual reading-comprehension passages with optional device narration are included in the learning hub.

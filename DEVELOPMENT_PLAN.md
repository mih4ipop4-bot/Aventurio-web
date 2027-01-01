# AVENTURIO — Plan de dezvoltare

> Document de lucru pentru repo-ul `mih4ipop4-bot/Aventurio-web`.
> Revizuit la 1 ianuarie 2027 după integrarea PR-urilor #61, #64 și #65 în `main`.
> Istoricul de mai jos păstrează deciziile și stările de la data lor; secțiunile de stare curentă reflectă `main` după aceste integrări.
> Convenție: **FAPT** = verificat în cod/la rulare; **ȚINTĂ** = propunere de atins, nu stare actuală.
> Acest plan completează `DEVELOPMENT_ROADMAP.md` (istoricul etapelor 1–63) și nu îl înlocuiește.

---

## 1. Viziune și public țintă

**Viziune:** un spațiu sigur, cald și fără reclame în care copiii mici joacă, învață și descoperă — în română și engleză, pe telefonul/tableta familiei, inclusiv fără internet — iar părinții văd progresul și controlează timpul de ecran.

- **Public principal (ȚINTĂ de produs):** copii de **3–7 ani**, ghidați de David (6), Liana (7) și Gabriel (3).
- **Public secundar (FAPT, deja în cod):** curriculum-ul acoperă patru benzi de vârstă — 3–4, 5–6, 7–10 și 11–12 ani. Conținutul pentru 8–12 ani rămâne, dar interfața și prioritățile de conținut se optimizează pentru 3–7 ani.
- **Părinții** sunt utilizatori de prim rang: profile izolate per copil, PIN, raport de progres cu stele, limită zilnică de ecran, backup local.
- **Valori:** fără pedepse în jocuri (greșeala se întâmpină blând și se poate reîncerca), fără chat, fără reclame, fără colectare de date personale, conținut potrivit vârstei și credinței familiei (Colțul credinței: rugăciune, valori, fapte bune).

## 2. Starea actuală (FAPT, 1 ianuarie 2027)

### 2.1 Ce e live
- Site public pe GitHub Pages: https://mih4ipop4-bot.github.io/Aventurio-web/ (din `main`, deploy controlat — vezi §8).
- Stack: Vite + React 19 + TypeScript + React Router, Tailwind v4, Zustand, Dexie/IndexedDB (date locale), i18next RO/EN, PWA (`vite-plugin-pwa`), Vitest + Testing Library + Playwright.
- 8 zone principale: `/` (acasă), `/aventuri`, `/jocuri`, `/invatare`, `/atelier`, `/povesti`, `/credinta`, `/parinti`; în plus, rute dedicate pentru misiuni (`/aventuri/misiuni/:missionId`), activități speciale (`/aventuri/activitati`) și jocuri (`/jocuri/:gameId`), plus pagina 404.
- **Linkurile directe reparate și live (azi):** subpaginile deschise direct / reîncărcate / partajate nu mai dau 404 de GitHub Pages (redirect SPA prin `public/404.html` + restaurarea căii în `index.html`, lanț verificat HTTP).
- Datele rămân pe dispozitiv (IndexedDB); fără cont, fără cloud, fără analitice. `PRIVACY.md`, `SECURITY.md`, `RELEASE_CHECKLIST.md`, `ACCEPTANCE_CHECKLIST.md`, `DEPLOYMENT.md` există în repo.

### 2.2 Interfața Juno și navigarea (integrate în `main`)
- `JunoHome` este pagina principală activă; include harta, alegerea ghidului și progresul/stelele citite din depozitul real de progres.
- Colțul credinței înregistrează completări în progresul local al profilului activ.
- PR #64 a introdus pagini separate pentru fiecare misiune și joc: `/aventuri/misiuni/:missionId`, `/aventuri/activitati` și `/jocuri/:gameId`; hub-urile funcționează ca directoare, iar activitățile speciale din aventuri au fost păstrate.
- PR #65 a aerisit pagina principală pe mobil, a grupat comenzile de accesibilitate într-un panou extensibil și a mărit țintele tactile din pagina de învățare. Secțiunile secundare ale paginii principale sunt restrânse inițial.
- PR #61 a adăugat raportul static 58/58 pentru catalog: 55 integrate, 3 parțiale și 0 neintegrate; raportul semnalează liste UI hard-codate paralele cu catalogul și riscul de drift.
- **Verificare:** PR-urile #61, #64 și #65 au trecut verificările CI de pe ramurile lor și au fost integrate în `main`. Rularea CI de pe `main` după ultima integrare trebuie verificată separat; integrarea nu înseamnă automat publicare.

### 2.3 Limitări și verificări rămase
- Stage 75 rămâne propunere de arhitectură; criptarea datelor din IndexedDB nu este activă. Nu activa implementarea fără decizie explicită și benchmark pe Android modest + desktop.
- PIN-ul local nu criptează datele. Backup-ul JSON este necriptat și poate conține prenume, vârste și progres; checklist-ul de acceptanță este în `docs/SECURITY_ACCEPTANCE_CHECKLIST.md`.
- Testarea pe Android fizic, inclusiv instalare PWA, mod avion, orientare, trasare și restaurare backup după repornire, rămâne deschisă; CI Chromium nu o substituie.
- Suportul audio extins rămâne amânat până la testarea integrală a aplicației, conform deciziei utilizatorului.
- Publicarea GitHub Pages este controlată separat; un merge în `main` nu înseamnă deploy.

## 3. Etape făcute (istoric pe scurt)

Detaliul complet: `DEVELOPMENT_ROADMAP.md` (etapele 1–63, cu jurnale) și istoricul PR-urilor.

| Perioadă | Ce s-a făcut |
|---|---|
| Etapele 1–8 | Fundație: repo, rutare, stare, IndexedDB, RO/EN, personaje, motor de activități, profile/progres/părinți, offline + accesibilitate de bază |
| Etapele 9–16 | Bibliotecă de învățare pe vârste, PIN părinți (PBKDF2), localizare completă, jocuri (memory, pattern), progres persistent, limită de ecran, alfabet complet cu diacritice, publicare GitHub Pages |
| Etapele 17–21 | Citire cu voce, aritmetică + înțelegerea textului, întărire PWA, întreținere CI, integrare în `main` |
| Etapele 22–36 | Curriculum 2.0: 4 benzi de vârstă, niveluri cu deblocare secvențială, formate multiple (alegere, adevărat/fals, pași ordonați, perechi, construire de cuvinte, răspuns numeric), citire/matematică practică, știință/geografie, misiuni creative ghidate, povești interactive cu ramificații |
| Etapele 37–52 | Joc logic în bibliotecă, misiuni de aventură interactive, raport părinți cu stele, accesibilitate Playwright, backup/restore local validat, izolare profile verificată, ștergere profil cu confirmare, întărire limită de ecran (multi-tab, suspendare, rollover) |
| Etapele 53–63 | Detectivul de cuvinte (dificultate după vârstă), povești noi, proiecte creative salvate, filtrare raport părinți, audit confidențialitate/securitate, acceptanță responsive + accesibilitate, release 2.0 |
| Etapele 64–74 | (din PR-uri) backup confirmat, stocare UI sigură, izolare profile + audit, backup/rollback/validare, date familiale offline, amânarea citirii datelor copilului până la deblocarea PIN, audit acces părinți |
| Stage 75 | Propunere arhitectură criptare + evaluare KDF — **neintegrat, CI roșu** |
| 1 ian 2027 | Revizie site; reparare linkuri directe (live); inventar ramuri/CI; prototip interfață Juno cu activități reale, verificat și reparat; integrare React pe ramură separată; stele din progres real + Colțul credinței legat la progres; navigare pe pagini în prototip |

## 4. Inventar mini-jocuri și activități (FAPT din cod)

### 4.1 Aplicația reală (main)
**Jocuri istețe:** director cu pagină separată pentru fiecare joc; inventarul catalogului este documentat în raportul de audit (58 ID-uri). Găsește perechea (memory), Secvența/Pattern, Quiz de logică, Detectivul de cuvinte (dificultate după vârstă).

**Învățare — 9 module:** traseu curriculum (4 benzi de vârstă × 8 niveluri = **32 de niveluri** cu provocări punctate și deblocare secvențială), numărare 1–10, trasare litere (31 de litere românești cu diacritice + cifre 0–9, multi-trăsătură), matematică adunare/scădere ghidată, înțelegerea textului citit, vocabular RO–EN, quiz de logică (partajat cu Jocuri), descoperire știință/geografie, practică adaptivă după vârstă.

**Aventuri:** director de misiuni și pagină dedicată fiecărei misiuni, cu feedback și progres per profil; activitățile speciale sunt păstrate pe pagina de activități.
**Povești:** povești interactive cu alegeri și consecințe (inclusiv teme știință/natură), citire cu voce opțională.
**Atelier creativ:** studio de desen tactil (culori, pensulă, undo, șterge, export), misiuni creative ghidate pas cu pas, proiecte salvate local cu nume (redeschidere/ștergere).
**Colțul credinței:** rugăciune scurtă + trei valori (bunătate, recunoștință, iertare); pe ramura Juno, completările se înregistrează în progres.
**Părinți:** profile izolate, PIN PBKDF2, raport progres cu stele + filtrare pe arii, limită zilnică de ecran, backup/restore JSON local (fără PIN), setări (limbă, sunet, voce, mișcare redusă).

**Teste (FAPT):** inventarul de 58 de activități și starea de integrare sunt documentate în `docs/audit-task-003-activitati.md`; PR #61 a adăugat teste E2E pentru traseele ghizilor și responsive. Numărul și rezultatul curent al testelor se verifică în Actions pentru commitul `main`, nu se preiau din rapoarte istorice ale ramurilor.

### 4.2 Prototipul Juno (21 de activități)
Aventuri: 3 povești cu alegeri. Jocuri: Numără stelele, Găsește perechea, Cât face?, Forme și culori. Învățare: Litere vesele, Numără 1–10, Mai mare/mai mic, Culori în engleză. Atelier: desen liber, colorat contur, ștampile. Povești: 2 povești pagină cu pagină + întrebare. Credință: rugăciuni dimineață/seară, versetul zilei, fapte bune de bifat. Părinți: PIN demonstrativ + progres local.
Rolul prototipului: dovadă de concept pentru interfață și idei de activități — **nu** se mută ca atare în aplicație; activitățile bune se reimplementează în React peste progresul real, doar unde aplicația nu are echivalent matur.

### 4.3 Câte țintim la lansare și câte mai trebuie adăugate (ȚINTĂ)

Principiu: **calitate și varietate pe vârste, nu număr umflat.** Aplicația are deja conținut matur; lipsurile reale sunt la 3–5 ani (activități foarte simple, fără citit) și la secțiunile subțiri (credință, povești scurte, jocuri senzoriale).

| Secțiune | Acum (FAPT) | Țintă la lansare | De adăugat (concret) |
|---|---|---|---|
| Jocuri istețe | 4 | **8** | Numără stelele (din prototip, în React), Forme și culori, Puzzle simplu cu piese mari, Găsește diferența / „Ce lipsește?” |
| Învățare | 9 module, 32 niveluri curriculum | 9 module + completări | Mai mare/mai mic (vizual), Culori în engleză cu pronunție, Sunete de animale/litere (audio), sortare după mărime/culoare pentru 3–4 ani |
| Aventuri | misiuni pe vârste | +3 misiuni scurte 3–5 ani | Harta comorii, Prietenii din pădure, Misiunea zilei (adaptate din prototip, peste progres real) |
| Povești | interactive cu ramificații | +4 povești scurte pagină cu pagină | 2 din prototip (David și steaua mică; Liana și ursulețul) + 2 noi, fiecare cu întrebare simplă și citire cu voce |
| Atelier | desen + misiuni + proiecte | +2 | Colorează personajele (contururi David/Liana/Gabriel), Ștampile tematice |
| Colțul credinței | rugăciune + 3 valori | +3 | Rugăciune de seară, Versetul zilei (rotit după dată, text verificat), Fapte bune de bifat azi (cu progres, fără umflare) |
| Părinți | profil/PIN/raport/limită/backup | completări, nu module noi | Raport săptămânal simplu, export progres lizibil, ghid scurt „cum folosești Aventurio” |

**Total de adăugat până la lansare: ~14 activități noi** (4 jocuri + 4 învățare + 3 aventuri + 4 povești − suprapuneri + 2 atelier + 3 credință, rotunjit), fiecare cu RO/EN, dificultate pe vârste, progres înregistrat și teste. Orice activitate nouă care nu trece cerințele din §7 nu intră, indiferent de număr.

Pe vârste (ȚINTĂ de acoperire la lansare):
- **3–4 ani:** cel puțin 8 activități fără citit (atinge, potrivește, colorează, numără până la 5, sunete) — azi cea mai subțire acoperire.
- **5–6 ani:** cel puțin 12 activități (litere, numărare 1–10, forme, memory, povești cu întrebare).
- **7 ani:** cel puțin 10 activități (citire scurtă, adunări, logică, detectiv de cuvinte, misiuni).
- 8–12 ani: conținutul curriculum existent rămâne, fără investiție nouă înainte de lansare.

### 4.4 Inventar pe ramuri — activități din celelalte ramuri (FAPT, verificat 2027-01-01)

Întrebare verificată: conțin celelalte ramuri activități/jocuri care lipsesc din `aventurio-interfata-juno` și ar trebui adaptate aici? **Răspuns: nu.** Comparație de arbore de fișiere + conținut (blob-uri) între ramura Juno (131 fișiere) și toate celelalte 19 ramuri remote, plus ID-urile de activități înregistrate în progres:

| Ramură | Fișiere lipsă față de Juno | Activități lipsă | Explicație |
|---|---|---|---|
| `main` | 0 | 0 | Ramura Juno pornește din main; diferențele sunt îmbunătățirile Juno (interfață, personaje, stele, vârste, credință) |
| `aventurio-development` | 0 | 0 | Integrat în main; versiuni mai vechi ale acelorași activități |
| `aventurio-stage-67…74` (16 ramuri: backup, profile, offline, audit, worklog) | 0 | 0 | Integrate prin PR-uri squash (#39–#54); conțin aceleași activități în versiuni mai vechi și muncă de date/securitate, nu jocuri noi |
| `aventurio-stage-75-encryption-architecture` | 0 | 0 | Doar criptare/securitate, fără activități; rămâne decizie separată (§5.5) |

Dovezi: niciun fișier (de niciun tip) de pe altă ramură nu lipsește din ramura Juno; niciun ID de activitate din progres nu există pe altă ramură fără să existe pe Juno; cataloagele de conținut (`learningContent`, `curriculum`, `tracing`, `drawingProjects`) sunt identice peste tot. Versiunile „unice" ale unor fișiere pe ramurile vechi (ex. `AdventureWorld`, `CharacterCard`, `ParentDashboard`) sunt stări anterioare integrării în main, nu conținut mai bogat — aducerea lor ar regresa aplicația.

Concluzie: tot conținutul de activități al repo-ului e deja pe ramura Juno, prin main. Activitățile noi de la lansare (§4.3) se creează noi (inspirate din prototip), nu se recuperează din ramuri. Ramurile vechi 67–74 pot fi șterse fără pierdere, la decizia proprietarului.

### 4.5 Catalogul de activități bilingve (sursa activităților noi, 2027-01-01)

Catalogul amplu furnizat de Mihai e structurat în cod la `src/content/activityCatalog.ts` (58 de activități după modulul civic §4.6, schema lui: id, ageGroup, module, level, title/objective RO+EN, mechanic, starsReward 3, estimatedMinutes, offlineReady; extins minimal cu status existing/partial/new față de aplicația reală, guide și section). Validat prin `src/content/activityCatalog.test.ts` (id-uri unice, RO/EN complete, valori valide, numărători). **Catalogul e doar date — activitățile partial/new nu sunt implementate prin acest fișier.**

**Ghizi și trasee (decizia lui Mihai, 2027-01-01): Gabriel = 3–4 ani, David = 5–6 ani, Liana = 7–10** — Liana acoperă traseele 7–10 și 11–12 ca o singură categorie, fără al patrulea ghid și fără categorie separată pentru 11–12. Eticheta categoriei Liana se actualizează din „7+” în „8+” și în interfață la implementare (§5.2).

| Traseu | Ghid | Activități | existing | partial | new |
|---|---|---|---|---|---|
| 3–4 Exploratorii Mici | Gabriel | 12 | 12 | 0 | 0 |
| 5–6 Descoperitorii | David | 14 | 14 | 0 | 0 |
| 7–10 Căutătorii de Cunoaștere | Liana (7–10) | 17 | 17 | 0 | 0 |
| 11–12 Maieștrii Aventurii | Liana (7–10) | 15 | 15 | 0 | 0 |
| **Total** | | **58** | **58** | **0** | **0** |

Pe module: învățare 22, jocuri 8, aventuri 16 (inclusiv cele 13 civice §4.6), povești 4, atelier 4, credință 4. „Existing” = echivalent jucabil azi (Memorie Mini, Trasarea Literelor, Tipare de Pădure); „partial” = mecanică sau conținut apropiat există și se extinde; „new” = de creat de la zero. Catalogul înlocuiește lista scurtă din §4.3 ca sursă a activităților noi (~14+ până la lansare se aleg din el, restul după lansare).

**Ordine recomandată de implementare:**
1. ✅ FĂCUT (2027-01-01, lotul 1): Vânătoarea de Culori, Formele Fermecate, Trenulețul Cifrelor, Cu ce literă începe?, Memorie bilingvă, Provocarea Înmulțirii (cronometru opțional, dezactivat implicit), Harta României, Sistemul Solar — implementate în `src/components/CatalogActivities.tsx`, accesibile din hub-urile Învățare/Jocuri, progres pe id-urile din catalog, dificultate pe categorii de vârstă, RO/EN, status actualizat la `existing` în catalog. Eticheta Liana actualizată la 8+ în interfață.
2. ✅ FĂCUT (2027-01-01, lotul 2): Sunetele Animalelor (ton WebAudio + onomatopee citită, fără fișiere audio externe), Ce nu se potrivește?, Desparte în silabe cu toba virtuală, Adunări pe Degete & Abac 1–20, Ceasul Poveștilor, Ariciul care și-a pierdut frunza, Albinuța Maya, Cine a făcut soarele și florile?, Bunătatea se Împarte — implementate în `src/components/CatalogActivities2.tsx`, accesibile din hub-urile Învățare/Jocuri, selectorul Povești și Colțul credinței, progres pe id-urile din catalog, dificultate pe categorii, RO/EN, status `existing` (20/45). Rămâne din această treaptă: Podul Cifrelor (aventuri).
3. ✅ FĂCUT (2027-01-01, lotul 3): Podul Cifrelor (aventuri), Pictură cu Degetul: Curcubeul și Construiește o Casă din Forme (atelier ghidat, cu salvare SVG), Pizza Fracțiilor, Sudoku pentru Copii 4×4/6×6, Balanța Logică, Pilda Semănătorului, Expediția în Peșteră, Enigma Castelului — implementate în `src/components/CatalogActivities3.tsx`, accesibile din Aventuri, Atelier, Învățare, Jocuri, Povești și Colțul credinței, progres pe id-urile din catalog, dificultate pe categorii, RO/EN, status `existing` (29/45). Rămân pentru lotul 4: Detectivul de Cuvinte grid, Atelierul de Citire Carpați, Stările de Agregare, Designul unei Nave Spațiale.
4. ✅ FĂCUT (2027-01-01, lotul 4): Detectivul de Cuvinte grid (3 teme: Ecosisteme, Spațiul Cosmic, Meserii; RO/EN după limbă), Atelierul de Citire: animale din Carpați (urs, râs, capră neagră; Adevărat/Fals + alegere multiplă), Laboratorul Stărilor de Agregare (încălzește/răcește apa: gheață→apă→vapori), Designul unei Nave Spațiale (atelier ghidat simetric, etichete EN wing/cockpit/booster, salvare SVG) — implementate în `src/components/CatalogActivities4.tsx`, accesibile din Învățare și Atelier, progres pe id-urile din catalog, dificultate pe categorii, RO/EN, status `existing` (33/45). **Traseul 7–10 e complet (13/13)**, la fel ca 3–4 și 5–6.
5. ✅ FĂCUT (2027-01-01, traseul 11–12 complet): Calculatorul de Procente & Reduceri, Arhitectul: Arie și Perimetru (grădină vizuală pe pătrățele), Gramatica în Acțiune (părți de vorbire RO + Past Simple vs Present Continuous EN), Circuitul Electric Simplu (baterie/fire/întrerupător, conductor vs izolator), Continentele și Capitalele (indicii progresive), Algoritmi fără Cod (blocuri ÎNAINTE/STÂNGA/DREAPTA/REPETĂ ×3, robot spre stea), Stația Ecologică 2040 (5 decizii, indicatoare energie/apă/reciclare), Cuvinte Încrucișate Bilingve, Criptogramă Cifrul lui Cezar (+1/+2), Detectivii Dezinformării (3 scenarii siguranță digitală), Posterul Planetei Mele (slogan bilingv, salvare SVG), Alegeri și Responsabilitate (scenarii morale, iertare) — implementate în `src/components/CatalogActivities5.tsx`, accesibile din Învățare, Jocuri, Aventuri, Povești, Atelier și Colțul credinței, progres pe id-urile din catalog, variante mai scurte pentru Gabriel/David, RO/EN, status `existing` (**45/45 — catalogul e complet implementat**).

### 4.6 Modulul de Educație Civică „Micii Cetățeni / Little Citizens” — ✅ FĂCUT (2027-01-01)

Sub-modul în Lumea Aventurilor (card „Micii Cetățeni”, fără intrare nouă în meniul principal), 13 activități furnizate de Mihai, implementate în `src/components/CivicActivities.tsx`, progres pe id-uri `civic-*` (insula Aventuri), etichete RO/EN în zona părinților, dificultate pe categorii, feedback cald fără pedepse. Catalog extins la **58/58 `existing`**.

- **3–4 (Gabriel):** Cuvintele magice, Împărțim și ne jucăm, Cine ne ajută în oraș?
- **5–6 (David):** Semaforul și trecerea (semafor vizual), Reciclăm împreună (sortare în 4 pubele), Prietenul bun.
- **7–10 (Liana 7–10):** Constituția clasei (alege 5 reguli), Drepturi și responsabilități, Micii Primari (buget de stele ale orașului, fiecare proiect ≥1 stea), Urgențe și 112 (educativ, fără încurajarea apelurilor).
- **11–12 (Liana 8+):** Votul și decizia de grup, Cetățenie digitală, Voluntariat și buget participativ (cauză + plan în 3 pași).
- **Insigne noi în Pașaport** (14 total): Eco-Erou ♻️, Pieton Atent 🚦, Cetățean Digital 🛡️, Prieten de Nădejde 🤝 — derivate din progresul real.
- **Misiuni offline** bifabile de părinte (sortat reciclarea, mulțumit, ajutat la masă), stare locală zilnică, stea la toate trei, fără vinovăție pentru ziua sărită.

## 5. Etapele următoare, în ordine

### 5.1 Integrarea interfeței Juno (imediat)
1. Deschidere PR `aventurio-interfata-juno` → `main` pentru verdict CI complet (audit, typecheck, unitare, build, PWA, e2e).
2. Revizuire vizuală pe telefon real (hartă, insule, zi/noapte, navigare) înainte de merge.
3. Merge doar cu CI verde; deploy live doar prin procedura controlată (§8), după acceptanța vizuală.
4. După merge: ștergerea ramurilor vechi integrate (67–74) doar cu acord explicit; prototipul rămâne în repo ca referință sau se arhivează.

### 5.2 Dificultate după ghid/vârstă — ✅ FĂCUT (2027-01-01, pe ramura `aventurio-interfata-juno`)
Categorii aliniate benzilor curriculumului, mapate pe ghizi (`src/domain/ageCategories.ts`): **Gabriel = 3–4 ani (early), David = 5–6 ani (preschool), Liana = 8+ ani (primary + traseul 11–12, o singură categorie — decizia lui Mihai, 2027-01-01; eticheta din interfață este 7–10 ani)**. Ghidul ales e categoria activă, citită la intrarea în activitate; dacă niciun ghid nu a fost ales vreodată, vârsta profilului activ sugerează ghidul inițial (sugestie, nu forțare — alegerea manuală nu e niciodată suprascrisă). Insignă discretă RO/EN în Jocuri și Învățare arată categoria; hub-ul de învățare pornește pe grupa ghidului. Fără cronometru pedepsitor la nicio vârstă; progresul/stelele/profilele/PIN-ul neatinse.

| Activitate | Gabriel 3–4 | David 5–6 | Liana 8+ |
|---|---|---|---|
| Găsește perechea | 3 perechi | 4 perechi | 6 perechi |
| Ce urmează? (pattern) | 3 runde, 2 opțiuni | 5 runde, 3 opțiuni | 8 runde (3 tipare grele noi), 3 opțiuni |
| Quiz de logică | 3 întrebări, 2 opțiuni | 4 întrebări, 3 opțiuni | 7 întrebări (șiruri numerice), 3 opțiuni |
| Detectivul de cuvinte | 3 runde | 5 runde | 7 runde |
| Matematică | 4 exerciții, sume ≤5, 2 opțiuni | 6 exerciții, ± până la 8, 3 opțiuni | 8 exerciții, două cifre + înmulțire, 3 opțiuni |
| Numărare | 1–5, țintă 5, 2 opțiuni | 1–10, țintă 10, 3 opțiuni | 11–20, țintă 10, 3 opțiuni |
| Citire și înțelegere | 2 texte, 2 opțiuni | 3 texte, 3 opțiuni | 3 texte, 3 opțiuni |
| Vocabular RO–EN | cuvinte ≤5 litere | cuvinte ≤6 litere | toate cuvintele |

Poveștile, atelierul, credința și aventurile rămân la fel pe vârste (conținut de explorat liber, fără parametri de dificultate; curriculumul și trasarea erau deja pe benzi de vârstă). Rămâne de făcut: suprascrierea dificultății de către părinte din zona părinților și ajutor blând după încercări repetate.

### 5.3 Conținut (activitățile din catalogul §4.5)
- Ordine: cea recomandată în §4.5 — întâi „partial” pe mecanici existente și golurile 3–5 ani, apoi jocurile noi, poveștile, credința; traseul 11–12 după lansare.
- Fiecare activitate: text RO cu diacritice + EN, voce opțională, progres `recordCompletion`, stele după regula unică, teste unitare + verificare jucată efectiv în browser înainte de livrare.

### 5.4 Profile, PIN, progres — finisaje
- Verificare cap-coadă: creare profil → activitate → stele pe hartă → raport părinți → backup → restore pe alt browser.
- Mesaje clare la erori de stocare (spațiu plin, date corupte) fără pierdere tăcută.
- PIN: re-blocare la ieșirea din zona părinților și la reîncărcare (verificat deja în etapele 74), fără a prezenta PIN-ul ca criptare.

### 5.5 Stage 75 — criptare (decizie separată, fără grabă)
- Investigarea CI-ului roșu și citirea propunerii înainte de orice cod nou.
- Decizie explicită: (a) se amână după lansare — datele sunt locale, minime, fără cloud; (b) se implementează doar backup criptat opțional; (c) criptare completă locală — doar cu testare de recuperare și fără risc de pierdere a progresului copiilor.
- Nicio integrare parțială: ori etapă completă cu teste de migrare/rollback, ori rămâne propunere documentată.

### 5.6 Accesibilitate
- Ținte tactile ≥ 48px, contrast verificat zi/noapte, focus vizibil, navigare cu tastatura, `prefers-reduced-motion` respectat peste tot, etichete aria RO/EN, text lizibil la 200% zoom.
- Verificare cu cititor de ecran pe fluxurile principale (hartă → activitate → părinți).

### 5.7 Performanță și PWA/offline
- Buget: prima încărcare rapidă pe telefon modest; chunk-uri împărțite (deja), imagini/emoji fără dependențe grele, fără fonturi externe blocante.
- Offline real: după prima vizită, toate secțiunile și activitățile funcționează fără rețea; actualizarea service worker-ului nu pierde progresul; indicator offline clar pentru părinți.
- Instalare ca aplicație (manifest, iconițe, splash) verificată pe Android + iOS.

### 5.8 Legal, confidențialitate, contact
- Pagini în site (nu doar în repo): Despre, Confidențialitate (pe înțelesul părinților), Contact, Termeni simpli.
- Fără date personale ale copiilor dincolo de prenume/vârstă/avatar local; fără conturi, fără reclame, fără urmărire.
- **Analitice: implicit fără.** Dacă vreodată se doresc statistici, doar agregate, anonime, fără identificatori, cu acordul părinților și documentat în pagina de confidențialitate — decizie separată, nu presupusă.

### 5.9 Testare pe dispozitive reale și beta
- Matrice minimă: Android modest + Android recent, iPhone, tabletă; Chrome/Safari; portrait/landscape.
- Beta închis cu 5–10 familii (părinți cunoscuți): sarcini simple de observat (copilul găsește singur un joc? părintele creează profil și vede stelele?), colectare de probleme, o rundă de reparații.
- Nicio lansare publică fără beta parcurs și problemele blocante închise.

### 5.10 Lansare efectivă
- Checklist go/no-go (§9) bifat integral; deploy controlat; verificare live după deploy (rute directe, PWA, offline, progres).
- Anunț simplu pentru părinți (ce e, pentru ce vârste, că e gratuit/fără reclame/date locale) — fără promisiuni neverificate.

## 6. Cerințe de calitate măsurabile

O schimbare intră în `main` doar dacă toate sunt adevărate:
- [ ] CI verde complet pe PR (audit dependențe, typecheck, teste unitare, build, verificare PWA, e2e).
- [ ] Teste noi/actualizate pentru comportamentul schimbat; niciun test slăbit ca să treacă.
- [ ] Zero erori de consolă pe fluxurile atinse, verificate în browser.
- [ ] Activitățile noi/modificate **jucate efectiv** cap-coadă înainte de livrare (nu doar citite în cod): pornire, răspuns bun/greșit, terminare, stea, rejucare, întoarcere.
- [ ] Mobil întâi: verificat la lățime de telefon; nimic acoperit de bara de navigare; butoane mari (≥48px), text netăiat.
- [ ] Contrast suficient în mod zi și noapte; `prefers-reduced-motion` respectat.
- [ ] RO complet cu diacritice corecte + EN complet pentru orice text nou (fără chei lipsă, fără text hardcodat într-o singură limbă).
- [ ] Fără pedepse: greșeala nu scade scor/stele, nu blochează, feedback cald; fiecare joc are cale de terminare și rejucare.
- [ ] Progres corect: o singură înregistrare per profil+activitate, stele după regula unică (≥90→3, ≥70→2, >0→1), izolare între profile, fără cifre inventate fără profil.
- [ ] Offline: activitatea funcționează după prima încărcare, fără rețea.
- [ ] Fără date noi colectate; orice stocare nouă documentată în `PRIVACY.md`.

## 7. Reguli de respectat în proiect

1. **Ramuri separate:** lucru nou pe ramură proprie; `main` primește doar prin PR cu CI verde. Niciun commit direct de funcționalitate pe `main`.
2. **Deploy controlat:** publicarea live doar cu `AVENTURIO RELEASE 2.0` în mesajul de commit sau declanșare manuală, după acceptanță; verificarea live după fiecare deploy.
3. **Siguranța copiilor întâi:** fără chat/comunicare între copii, fără reclame, fără linkuri externe din zona copilului, fără achiziții.
4. **Date minime, locale:** fără conturi, fără cloud, fără analitice implicite; backup doar manual, de către părinte, cu avertisment că fișierul conține date ale copiilor.
5. **PIN cinstit:** barieră de acces accidental, nu criptare; nu se promite mai mult decât face.
6. **Conținut potrivit vârstei și credinței:** limbaj simplu, valori pozitive; textele din Colțul credinței (rugăciuni, versete) verificate din sursă tradițională, niciodată parafrazate ca text autentic.
7. **Verificare înainte de livrare:** ce nu a fost jucat/testat se spune cinstit ca neverificat; estimările se marchează ca estimări.
8. **O etapă o dată:** nu se începe o etapă nouă mare înainte ca precedenta să fie integrată sau închisă explicit; stage 75 nu blochează lansarea.
9. **Istoric curat:** ramurile integrate se șterg doar cu acord explicit; deciziile importante se notează în roadmap/plan.
10. **Fără regresii tăcute:** profilele, progresul și setările existente supraviețuiesc fiecărei actualizări (migrare testată sau format neschimbat).

## 8. Criterii de lansare efectivă (go / no-go)

Lansarea publică se face doar când **toate** sunt bifate:
- [ ] Interfața Juno integrată în main, CI verde, live verificat (rute directe, hartă, stele reale).
- [ ] Activitățile-țintă din §4.3 livrate sau lista redusă explicit, cu acordul proprietarului.
- [ ] Acoperire pe vârste atinsă (§4.3) sau abateri asumate în scris.
- [ ] Testare pe dispozitive reale (matricea §5.9) fără probleme blocante.
- [ ] Beta cu părinți parcurs; problemele blocante reparate și retestate.
- [ ] Pagini Despre / Confidențialitate / Contact în site; texte verificate.
- [ ] PWA instalabilă + offline verificat pe Android și iOS.
- [ ] Accesibilitate: fluxurile principale parcurse cu tastatura și cititor de ecran.
- [ ] Backup/restore verificat cap-coadă; ștergerea profilului confirmată și sigură.
- [ ] Performanță: încărcare acceptabilă pe telefon modest, fără erori de consolă.
- [ ] Plan de revenire: se știe cum se revine la versiunea anterioară dacă deploy-ul strică ceva.
- [ ] Decizia stage 75 luată explicit (amânat sau implementat complet) — nu rămasă în aer.

## 9. Riscuri și mitigări

| Risc | Impact | Mitigare |
|---|---|---|
| Vocile dispozitivului lipsesc (citire cu voce indisponibilă) | Activități mai greu de folosit de cei mici | Degradare elegantă, text mereu vizibil, părinte poate citi; verificat pe dispozitive reale |
| Pierderea progresului (ștergere date browser, actualizare PWA) | Dezamăgire copii/părinți | Backup manual promovat în zona părinților; format stabil; teste de migrare |
| Criptare stage 75 grăbită | Date blocate/pierdute ireversibil | Decizie separată, etapă completă cu rollback sau amânare (§5.5) |
| Conținut prea greu pentru 3–4 ani | Abandon, frustrare | Dificultate după ghid/vârstă, ajutor blând, beta observat |
| Cache vechi la utilizatori (PWA/service worker) | Versiune veche după lansare | Verificare actualizare SW în beta; mesaje clare de reîncărcare |
| Domeniu de găzduire gratuit (GitHub Pages) | Limite, fără backend | Acceptat pentru lansare: totul e local; mutarea ulterioară nu schimbă datele utilizatorilor |
| Așteptări de „aplicație în magazin” | Confuzie părinți | Comunicare clară: se instalează din browser (PWA), fără cont |


## 10. Direcții de platformă Aventurio 2.0 — motivație, personalizare, accesibilitate, părinți (propunere Mihai, 2027-01-01)

Principii neschimbate: **offline-first** (totul funcționează fără rețea după prima încărcare) și **privacy-first** (datele rămân pe dispozitiv, fără conturi, fără analitice, fără reclame). Diferența dintre „o colecție de exerciții” și o platformă pe care copiii revin zilnic stă în sistemele de mai jos — fiecare mapată pe starea reală din cod (verificat 2027-01-01 pe ramura `aventurio-interfata-juno`): **existing** = există, **partial** = există o bază de extins, **new** = de creat.

### 10.1 Gamificare blândă (fără dependență sau presiune)

| Direcție | Stare | Prioritate / fază | Efort | Dependențe |
|---|---|---|---|---|
| Mascotă/companion evolutiv: casa/grădina/nava ghidului crește cu stelele (fără monede reale, fără loot boxes) | **partial** — ghizii David/Liana/Gabriel cu portrete reale și stelele din progres există; evoluția vizuală e nouă | Medie / după lansare | M | Stele (există); praguri de creștere documentate; artă SVG pe etape |
| Pașaportul Aventurierului: stickere/insigne tematice bilingve (Maestrul Diacriticelor, Explorator Spațial, 7 zile la rând) | **partial** — progresul per activitate și stelele există; insignele și colecția sunt noi | Mare / la lansare (v1 simplă) | M | Reguli de acordare derivate din progres existent, fără stocare paralelă; atenție la insignele de tip „zile la rând” (vezi reguli §10.7) |
| Hartă a progresului pe lumi: insule/stații SVG care se colorează și se deblochează treptat | **partial** — harta Juno cu insule + insigne de stele și deblocarea nivelurilor din curriculum există; colorarea progresivă a lumilor e nouă | Mare / la lansare | M | Progres pe insule (există, `explorerStars`); praguri de colorare/deblocare blânde, fără blocarea conținutului de bază |

### 10.2 Învățare adaptivă și retenție inteligentă (100% local)

| Direcție | Stare | Prioritate / fază | Efort | Dependențe |
|---|---|---|---|---|
| Repetiție spațiată: greșelile reapar discret după 1, 3 și 7 zile (IndexedDB) | **new** — progresul stochează doar scor/terminat/`updatedAt` per activitate, nu greșelile pe itemi | Mare / după lansare (cere istoric) | L | Captarea greșelilor pe itemi în activități (schimbare de schemă + migrare testată); reguli de programare; backup include noile date |
| Aventură Zilnică 3–5 minute: 1 limbă + 1 logică/mate + 1 curiozitate | **partial** — practica adaptivă pe vârste (citire+mate) există; compoziția zilnică și curiozitatea sunt noi | Mare / la lansare | M | Selectarea activităților pe categorie (există); conținut de curiozități RO/EN; fără penalizarea zilei sărite |
| Dificultate automată: 3 greșeli consecutive → indiciu vizual + scădere temporară, fără mesaj negativ | **partial** — dificultatea pe ghid/vârstă și indicii punctuale există; regula celor 3 greșeli e nouă (notată deja ca rămasă în §5.2) | Mare / înainte de lansare | M | Numărarea greșelilor în sesiune (nu istoric lung); aplicare uniformă prin helper comun, nu per activitate |

### 10.3 Accesibilitate și moduri senzoriale (3–12 ani)

| Direcție | Stare | Prioritate / fază | Efort | Dependențe |
|---|---|---|---|---|
| Mod prietenos cu dislexia: font lizibil, spațiere mărită litere/rânduri, contrast blând crem/pastel | **new** — fontul actual e Nunito, fără mod dedicat; `prefers-reduced-motion` există | Mare / înainte de lansare | S–M | Setare în zona părinților + comutator vizibil; verificare contrast zi/noapte; fără font extern blocant (offline) |
| Mod „Fără sunet / Liniște” și „Fără cronometru”, ușor de găsit | **partial** — comutatoare sunet/voce există în zona părinților; cronometrul e deja opțional (Înmulțirea); lipsește accesul rapid din zona copilului și un mod liniște unitar | Mare / înainte de lansare | S | Setările existente (`soundEnabled`, `voiceEnabled`); niciun sunet nu pornește singur în mod liniște |
| Suport audio TTS pe butoanele importante pentru 3–5 ani | **partial** — `ReadAloudButton` există în povești, citire, vocabular, curriculum, credință; acoperirea butoanelor/instrucțiunilor e incompletă | Mare / înainte de lansare (fluxurile principale) | M | Vocea dispozitivului (degradare elegantă dacă lipsește, §9); etichete RO/EN pentru fiecare buton citit |

### 10.4 Experiențe offline-real („de pe ecran în lumea reală”)

| Direcție | Stare | Prioritate / fază | Efort | Dependențe |
|---|---|---|---|---|
| Fișe printabile generate local SVG/PDF: trasare, labirinturi, sudoku, diplome cu numele copilului | **partial** — salvarea SVG există (desen, curcubeu, casă, navă); fișele și diploma sunt noi | Medie / la lansare (v1: diplomă + 2–3 fișe) | M | Generare locală + CSS de printare (PDF prin printarea browserului, fără server); numele doar din profilul local |
| Misiuni offline în casă/natură, bifate de părinte („Găsește 3 obiecte triunghiulare”) | **new** — faptele bune din Colțul credinței sunt cel mai apropiat model | Medie / după lansare | M | Catalog de misiuni RO/EN pe vârste; bifare de către părinte (PIN), stele fără umflare (o înregistrare per misiune) |
| Calendar de lectură: cărți citite fizic notate, cu stele în Aventurio | **new** | Mică / după lansare | S–M | Introducere de către părinte; fără titluri impuse; stele plafonate ca la credință |

### 10.5 Instrumente în Zona Părinților

| Direcție | Stare | Prioritate / fază | Efort | Dependențe |
|---|---|---|---|---|
| Recomandări săptămânale automate din istoricul local („excelent la forme, de exersat scăderi 10–20”) | **partial** — raportul cu stele/categorii există; recomandările sunt noi, iar istoricul pe încercări nu se stochează încă | Mare / la lansare (v1 din scoruri existente), v2 după istoricul de greșeli | M | Reguli transparente, calculate local; fără etichete negative despre copil; depinde de §10.2 pentru precizie |
| Planificator de rutină / limită flexibilă: școală vs weekend, mesaj prietenos de încheiere în locul blocării bruște | **partial** — limita zilnică și `ScreenTimeGuard` există; programul diferențiat și încheierea prietenoasă sunt noi | Mare / înainte de lansare (încheierea prietenoasă), restul la lansare | S–M | Setările existente; avertizare blândă înainte de limită; niciodată blocare în mijlocul unei activități fără anunț |
| Backup criptat cu parolă (Web Crypto), backupul JSON actual fiind necriptat | **partial** — backup/restore JSON există și e verificat; criptarea e nouă | Medie / după lansare, legat de decizia stage 75 (§5.5) | M–L | Parolă doar a părintelui, recuperare imposibilă fără ea (spus cinstit); teste de migrare/rollback; nu blochează lansarea |

### 10.6 Comunitate fără conturi online

| Direcție | Stare | Prioritate / fază | Efort | Dependențe |
|---|---|---|---|---|
| Mod grădiniță/școală: vedere pentru educatori, setări pe clasă, fișe tematice | **new** — profilele multiple există, vederea de clasă nu | Mică / după lansare | L | Decizie de produs separată; fără date ale copiilor din clasă dincolo de necesar; fișele din §10.4 |
| Pachete de conținut modulare JSON descărcabile („Animale din România”, „Spațiul Cosmic”) | **partial** — catalogul structurat există, conținutul e în cod; descărcarea/instalarea de pachete e nouă | Mică / după lansare | L | Găzduire și validare de schemă; tensiune cu offline-first — pachetele instalate trebuie să meargă offline; fără conținut terț neverificat |

### 10.7 Reguli de siguranță pentru aceste sisteme

1. **Fără dependență, fără presiune:** fără monede reale, loot boxes, recompense aleatorii, clasamente între copii sau mesaje de vinovăție („ai pierdut seria!”). Insignele de consecvență sărbătoresc, nu pedepsesc ziua sărită.
2. **Nimic nu se pierde:** stelele, insignele și evoluția companionului nu scad niciodată; dificultatea scăzută temporar e ajutor, nu regres înregistrat.
3. **Date doar locale:** greșelile, istoricul și recomandările rămân în IndexedDB pe dispozitiv; intră în backupul manual al părintelui, niciodată online; orice stocare nouă se documentează în `PRIVACY.md` (§6).
4. **Părintele controlează:** modurile senzoriale, limitele și bifările offline sunt setate/bifate de părinte (PIN); copilul nu poate cumpăra, descărca sau partaja nimic.
5. **Accesibilitatea nu e opțiune de marketing:** modurile din §10.3 se verifică pe dispozitive reale și cu cititor de ecran, ca restul fluxurilor (§5.6, §5.9).

### 10.8 Ordinea recomandată de implementare

1. **Înainte de lansare** (mic efort, mare încredere): dificultate automată blândă (§10.2), mod liniște + fără cronometru ușor de găsit, mod prietenos cu dislexia, TTS pe fluxurile principale, încheiere prietenoasă la limita de ecran. ✅ **FAZA 1 FĂCUTĂ** (2027-01-01): mecanism comun de dificultate blândă (indiciu + opțiuni reduse după 3 greșeli, revenire treptată), bară de accesibilitate vizibilă pe toate paginile (Liniște / Fără cronometru / Citire ușoară, persistate local), mod prietenos cu dislexia, voce pe salutul ghidului și harta insulelor, încheiere caldă cu portretul ghidului la limita de ecran.
2. **La lansare** (motivul de revenire zilnică): Aventură Zilnică, Pașaportul Aventurierului v1, harta care se colorează, recomandări săptămânale v1 din scorurile existente, diplomă + fișe printabile v1, limită școală/weekend. ✅ **FAZA 2 FĂCUTĂ** (2027-01-01): Aventură Zilnică deterministă pe zi+categorie (limbă+logică+curiozitate, stea reală, zile cumulative fără serie pedepsitoare), Pașaport cu 10 insigne bilingve din progresul real, insule care strălucesc cu stelele (fără blocare), recomandări săptămânale locale în zona părinților, diplomă + fișe de trasare/Sudoku SVG generate local, limită separată școală/weekend cu încheierea prietenoasă păstrată.
3. **După lansare** (cer istoric sau decizii separate): repetiție spațiată (după captarea greșelilor), companion evolutiv, misiuni offline, calendar de lectură, backup criptat (cu decizia stage 75), mod grădiniță/școală, pachete modulare.

Nicio direcție de aici nu blochează lansarea pentru 3–7 ani (§8); cele din faza 1 intră în checklist doar dacă sunt livrate și verificate ca restul (§6).

---

*Plan viu: se actualizează la fiecare etapă închisă — ce s-a făcut se mută în §3, țintele atinse se bifează, numerele se re-inventariază din cod, nu din memorie.*


## Lansare 2027-01-01

Interfața Juno cu harta ținuturilor plutitoare, personajele reale David/Liana/Gabriel, catalogul complet de 58 de activități pe 4 trasee de vârstă (inclusiv Educația Civică — Micii Cetățeni), accesibilitatea (faza 1) și sistemele de motivație blândă (faza 2: Aventură Zilnică, Pașaport, hartă colorată) sunt publicate live.

## Trasee de personaj (2027-01-01)

Personalizarea completă după personaj, peste adaptarea pe vârstă: trei trasee distincte, câte unul per ghid, pe pagina principală lângă ghidul ales (schimbarea ghidului schimbă traseul).

- **Gabriel (3–4) — „Prima mea aventură”** (7 misiuni, 2 capitole): Cuvintele magice, Vânătoarea de Culori, Formele Fermecate → Sunetele Animalelor, Împărțim și ne jucăm, Ariciul, Cine a făcut soarele și florile. Dialoguri cu propoziții foarte scurte și calde.
- **David (5–6) — „Descoperitorul”** (8 misiuni, 2 capitole): Cu ce literă începe, Silabe, Podul Cifrelor, Abac → Semaforul, Reciclarea, Casa din Forme, Bunătatea se Împarte. Ton curios și jucăuș.
- **Liana (8+) — „Căutătoarea de cunoaștere”** (8 misiuni, 2 capitole): Harta României, Sistemul Solar, Enigma Castelului, Procente → Constituția clasei, Drepturi și responsabilități, Cetățenie digitală, Alegeri și Responsabilitate. Ton provocator și încurajator.

Fiecare misiune are obiectiv în limbaj de copil și dialog al personajului înainte; dialog la începutul traseului, la final de capitol și la finalul călătoriei (bule cu portret, RO/EN, voce opțională respectând modul Liniște). Misiunile se bifează din progresul real existent (id-uri din catalog, neatinse), stațiile se colorează, următoarea misiune e evidențiată, accesul liber la activități rămâne deschis — fără blocări, fără pedepse. Cod: `src/domain/characterPaths.ts` + `src/components/CharacterPath.tsx`, cu teste de domeniu și componentă.

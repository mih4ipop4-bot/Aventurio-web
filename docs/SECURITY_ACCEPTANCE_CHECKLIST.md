# AVENTURIO — Checklist de acceptanță pentru date locale și securitate

**Scop:** verificare practică a protecției datelor familiei înainte de orice decizie privind criptarea. Acest document descrie comportamentul actual și testele necesare; nu activează și nu implementează criptare.

## 1. Situația actuală — limite care trebuie înțelese

- PIN-ul local al zonei părinților folosește un verificator PBKDF2 și protejează în principal împotriva accesului accidental prin interfață.
- PIN-ul **nu criptează** profilurile, progresul sau setările stocate în IndexedDB. Cine obține acces direct la datele browserului/dispozitivului poate ocoli ecranul PIN.
- Backup-ul exportat este JSON **necriptat**. Poate conține prenumele copiilor, vârstele, progresul și setările; nu trebuie să conțină PIN-ul.
- Ștergerea datelor browserului, dezinstalarea PWA sau resetarea telefonului poate șterge datele locale dacă nu există o copie de siguranță separată.
- Nu există sincronizare cloud sau ștergere de la distanță. Un backup copiat în Downloads, e-mail sau cloud poate rămâne accesibil potrivit securității acelui cont/dispozitiv.
- Propunerea Stage 75 nu este implementată: IndexedDB rămâne necriptat la repaus.

## 2. Teste funcționale obligatorii

### PIN și acces parental
- [ ] Configurează un PIN de 4–8 cifre; verifică validarea și confirmarea PIN-ului.
- [ ] Introdu un PIN greșit de mai multe ori; zona părinților trebuie să rămână blocată.
- [ ] Reîncarcă aplicația și redeschide-o; datele copilului nu trebuie afișate înainte de deblocarea corectă.
- [ ] Blochează manual zona părinților și verifică faptul că datele nu rămân afișate în interfață.
- [ ] Verifică mesajul de eroare pentru o pereche hash/salt incompletă; aplicația nu trebuie să permită configurarea accidentală a unui PIN nou peste o credențială incompletă.

### Izolarea profilurilor și persistență
- [ ] Creează două profiluri cu vârste diferite și completează activități diferite pentru fiecare.
- [ ] Schimbă profilul activ și verifică faptul că raportul, stelele și progresul aparțin profilului corect.
- [ ] Reîncarcă aplicația și verifică persistența separată a ambelor profiluri.
- [ ] Repetă testul după utilizare offline, după prima încărcare.

### Backup și restaurare
- [ ] Exportă backup-ul și inspectează-l local ca JSON: confirmă că include numai câmpurile documentate și că PIN-ul/hash-ul/salt-ul nu sunt incluse.
- [ ] Confirmă că fișierul este lizibil/necriptat și tratează-l ca pe un document cu date despre copii.
- [ ] Încearcă restaurarea și anulează confirmarea: datele existente trebuie să rămână intacte.
- [ ] Restaurează un backup valid: verifică numărul profilurilor, progresul, setările și păstrarea PIN-ului dispozitivului.
- [ ] Testează un fișier corupt, versiune necunoscută și ID-uri duplicate: importul trebuie respins fără modificarea datelor existente.
- [ ] Închide și redeschide browserul/PWA, apoi verifică datele restaurate.

## 3. Scenarii de pierdere sau furt al telefonului

- [ ] **Telefon pierdut, blocat cu PIN-ul sistemului:** verifică protecția oferită de blocarea Android; nu presupune că PIN-ul AVENTURIO criptează baza de date.
- [ ] **Telefon accesibil/deblocat:** consideră datele locale expuse unei persoane care poate deschide browserul sau inspecta stocarea.
- [ ] **Telefon resetat sau PWA dezinstalată:** verifică pierderea datelor locale și procedura de restaurare dintr-o copie separată.
- [ ] **Backup păstrat în Downloads/e-mail/cloud:** verifică cine poate accesa fișierul și șterge copiile de test după acceptanță.
- [ ] Notează modelul telefonului, versiunea Android, browserul, versiunea aplicației și rezultatul fiecărui scenariu.

## 4. Benchmark și arhitectura Stage 75 — numai înaintea unei implementări aprobate

Propunerea documentată prevede:
- DEK aleatoriu de 256 biți pentru criptarea datelor, AES-256-GCM per înregistrare.
- KEK derivată din PIN prin Argon2id pentru împachetarea DEK; parametrii KDF nu sunt încă aleși.
- Cheie de recuperare independentă, aleatorie, cu entropie ridicată (propunere 128–256 biți).
- Backup criptat implicit; export necriptat numai după avertizare și confirmare explicită.
- Migrare opt-in numai după un backup pre-migrare verificat; fără fallback silențios la plaintext; fail closed dacă suportul criptografic lipsește.

Înainte de a selecta parametrii KDF:
- [ ] Rulează `npm install` și `npm run benchmark:kdf` pe PC.
- [ ] Deschide pagina benchmark pe un telefon Android modest, în aceeași rețea Wi-Fi; păstrează fila în prim-plan.
- [ ] Rulează toate cele 5 profiluri × 5 măsurători pe fiecare platformă.
- [ ] Salvează rapoartele cu modelul dispozitivului, browserul, versiunea sistemului și timpii măsurați.
- [ ] Nu introduce PIN-uri reale, chei de recuperare sau date de familie în benchmark.
- [ ] Compară timpul de deblocare și rezistența la ghicire offline; nu alege parametrii doar pe baza desktopului.

**Nu activa criptarea, migrarea sau schimbarea formatului backup-ului fără aprobarea explicită a utilizatorului.**

## 5. Criterii de acceptanță / decizie

- [ ] Toate testele funcționale de mai sus trec pe Android fizic și desktop.
- [ ] Backup-ul/restaurarea sunt demonstrate cu un fișier de test, inclusiv anulare și rollback la import invalid.
- [ ] Riscurile actuale (PIN fără criptare, JSON necriptat, pierdere la resetare) sunt prezentate clar părintelui.
- [ ] Rapoartele KDF sunt obținute de pe Android modest și desktop, fără secrete reale.
- [ ] Orice propunere de activare a criptării este prezentată separat pentru aprobare; acest checklist singur nu autorizează implementarea.

# Contribuții la AVENTURIO

Mulțumim că vrei să ajuți! Aventurio este o platformă educațională gratuită
pentru copii de 3–12 ani. Contribuțiile cele mai valoroase: activități noi,
corecturi de text (română/engleză), accesibilitate și rapoarte de erori clare.

## Reguli de aur (nu se negociază)

1. **Datele copiilor rămân pe dispozitiv.** Fără conturi, fără analytics, fără
   urmărire, fără servicii externe care primesc date despre copil.
2. **Fără reclame și fără mecanici de dependență:** fără monede, loot boxes,
   clasamente, serii care se pierd sau mesaje de vinovăție.
3. **Feedback mereu cald.** Greșeala primește îndemn blând și reîncercare,
   niciodată pedeapsă sau mesaj negativ.
4. **Bilingv complet:** orice text vizibil există în română (cu diacritice
   corecte: ă, â, î, ș, ț) și în engleză.
5. **Offline-first:** funcționalitatea nouă trebuie să meargă fără internet,
   după prima încărcare.

## Cum contribui

1. Deschide un [issue](https://github.com/mih4ipop4-bot/Aventurio-web/issues)
   pentru idei mari, înainte de a scrie mult cod.
2. Lucrează pe o ramură separată, nu direct pe `main`.
3. Instalează și verifică local (Node.js 22):

   ```bash
   npm install
   npm run typecheck
   npm test -- --run
   npm run build
   ```

4. Activitățile noi se adaugă în catalogul din `src/content/activityCatalog.ts`
   și primesc cel puțin un test de flux complet, inclusiv înregistrarea
   progresului.
5. Deschide un Pull Request spre `main` cu descriere clară: ce ai schimbat,
   cum ai verificat, capturi dacă ai atins interfața.

## Publicare

Deploy-ul pe GitHub Pages pornește numai de pe `main`, pentru commituri al
căror mesaj conține `AVENTURIO RELEASE 2.0` sau manual din GitHub Actions.
Nu include această frază în Pull Request-uri obișnuite — lansarea o decide
maintainerul. Detalii în [DEPLOYMENT.md](./DEPLOYMENT.md) și planul complet în
[DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md).

## Raportarea problemelor

Folosește template-urile de issue. **Nu include date personale ale copiilor**
(nume, fotografii, backup-uri) în rapoarte publice. Pentru probleme de
securitate, vezi [SECURITY.md](./SECURITY.md).

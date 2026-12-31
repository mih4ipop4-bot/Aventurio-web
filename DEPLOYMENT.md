# Publicare AVENTURIO 2.0

## Adresa GitHub Pages
https://mih4ipop4-bot.github.io/Aventurio-web/

AVENTURIO 2.0 este versiunea publicată în prezent la această adresă. Lansările viitoare vor actualiza același site; nu se creează o adresă separată.

## Configurația necesară
În repository, **Settings → Pages → Build and deployment**, sursa trebuie să fie **GitHub Actions**. Workflow-ul folosește ramura stabilă `main`, baza `/Aventurio-web/`, manifestul PWA și iconurile cu aceeași cale.

## Regula lansării finale
- Workflow-ul poate fi declanșat manual numai de pe ramura `main`; joburile de build și deploy verifică explicit `github.ref == 'refs/heads/main'`.
- Publicarea automată la push este permisă numai pentru commitul de lansare cu mesajul `AVENTURIO RELEASE 2.0`.
- Înainte de deploy, workflow-ul de release execută auditul dependențelor, TypeScript, testele unitare, build-ul de producție, verificarea PWA și testele Playwright.
- Deploy-ul rulează numai dacă toate verificările din jobul de build au trecut și commitul este pe `main`.
- Nu se publică modificări din `aventurio-development` și nu se publică versiuni intermediare.

## Verificare după lansare
1. Deschide adresa publică și verifică pagina principală și modulele principale.
2. Verifică instalarea PWA pe Android și desktop.
3. Verifică încărcarea offline după prima instalare și cache.
4. Consultă [RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md).

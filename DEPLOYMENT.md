# Publicare AVENTURIO

## Țintă implicită
GitHub Pages, cu URL-ul de proiect:
`https://mih4ipop4-bot.github.io/Aventurio-web/`

Build-ul folosește automat baza `/Aventurio-web/` în GitHub Actions și `/` în dezvoltarea locală. Routerul, manifestul PWA și iconurile folosesc aceeași bază.

## Activare necesară în GitHub
1. Deschide repository-ul și intră în **Settings → Pages**.
2. La **Build and deployment**, alege **GitHub Actions** ca sursă.
3. Păstrează ramura `main` ca ramură stabilă.
4. După ce versiunea de dezvoltare este verificată și aprobată pentru lansare, integreaz-o în `main`. Workflow-ul `Deploy AVENTURIO to GitHub Pages` va construi și publica automat la push pe `main`. Dacă îl pornești manual, selectează tot `main` ca branch; joburile refuză publicarea din ramura de dezvoltare.
5. Verifică URL-ul public și instalarea PWA pe Android și desktop.

## Stare
Workflow-ul de publicare este pregătit, dar nu a fost rulat: `main` a rămas neatinsă, iar setarea Pages trebuie activată din interfața repository-ului. Nu există încă o adresă publică verificată.

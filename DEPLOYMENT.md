# Publicare AVENTURIO

## Țintă implicită
GitHub Pages, cu URL-ul de proiect:
`https://mih4ipop4-bot.github.io/Aventurio-web/`

Build-ul folosește automat baza `/Aventurio-web/` în GitHub Actions și `/` în dezvoltarea locală. Routerul, manifestul PWA și iconurile folosesc aceeași bază.

## Activare necesară în GitHub
1. Deschide repository-ul și intră în **Settings → Pages**.
2. La **Build and deployment**, alege **GitHub Actions** ca sursă.
3. Păstrează ramura `main` ca ramură stabilă.
4. Publicarea este intenționat manuală: după aprobarea explicită a lansării, intră în **Actions → Deploy AVENTURIO to GitHub Pages → Run workflow** și selectează `main`. Workflow-ul refuză publicarea din ramura de dezvoltare.
5. Verifică URL-ul public și instalarea PWA pe Android și desktop.

## Stare
Codul este integrat în `main`. Workflow-ul de publicare este pregătit pentru pornire manuală, după aprobarea explicită a lansării. Setarea Pages trebuie activată din interfața repository-ului. Nu există încă o adresă publică verificată.

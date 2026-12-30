# Securitate AVENTURIO

## Raportarea problemelor
Pentru o problemă de securitate, nu publicați date personale ale copiilor sau detalii exploatabile într-un issue public. Contactați administratorul repository-ului prin canal privat GitHub.

## Principii
- Datele profilurilor și progresului rămân local în IndexedDB.
- Nu sunt incluse conturi, sincronizare cloud sau chat.
- Nu există reclame în versiunea inițială.
- Dependențele și build-ul sunt verificate prin GitHub Actions.

## Limitări cunoscute
- Zona părinților nu are autentificare sau blocare cu PIN; este o interfață de organizare, nu o barieră de securitate.
- Datele locale pot fi pierdute la ștergerea datelor browserului, resetarea dispozitivului sau dezinstalarea mediului PWA.
- Aplicația nu trebuie să colecteze sau să afișeze informații sensibile despre copii.

## Verificări înainte de lansare
- [ ] Revizuire dependențe și vulnerabilități npm.
- [ ] Testare PWA pe Android și desktop.
- [ ] Verificarea politicii de confidențialitate și a textelor pentru părinți.
- [ ] Testare restaurare după închidere și redeschidere browser.

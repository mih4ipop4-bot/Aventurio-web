# Securitate AVENTURIO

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
- Limita de timp se bazează pe timpul cât aplicația este vizibilă și nu este un control parental la nivel de sistem de operare.
- Lectura vocală folosește API-ul de sinteză vocală al dispozitivului; unele voci pot necesita conexiune, în funcție de sistem.
- Aplicația nu trebuie să colecteze sau să afișeze informații sensibile despre copii.

## Verificări înainte de lansare
- [ ] Revizuire dependențe și vulnerabilități npm.
- [ ] Testare PWA pe Android și desktop.
- [ ] Verificarea politicii de confidențialitate și a textelor pentru părinți.
- [ ] Testare restaurare după închidere și redeschidere browser.

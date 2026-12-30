# Confidențialitate AVENTURIO

AVENTURIO este proiectat pentru utilizare locală, cu colectare minimă de date.

## Date păstrate pe dispozitiv
- Profilurile copiilor (prenume, vârstă și avatar).
- Progresul activităților și scorurile.
- Setările locale ale aplicației, inclusiv preferința de limbă, sunet, lectură vocală, mișcare redusă și limita zilnică.
- Minutele de utilizare zilnică, stocate în localStorage pe dispozitiv.

Aceste informații sunt păstrate în IndexedDB în browserul/dispozitivul utilizat. Zona părinților permite exportul și restaurarea manuală a profilurilor, progresului și setărilor printr-un fișier JSON local. Fișierul de backup nu este criptat, poate conține prenumele, vârstele și progresul copiilor și nu include PIN-ul părinților; păstrează-l într-un loc sigur. Ștergerea datelor site-ului sau a profilului browserului poate șterge și aceste informații. Nu există sincronizare în cloud în această versiune. Lectura vocală folosește vocile disponibile prin sistemul dispozitivului; disponibilitatea fără internet depinde de motorul vocal instalat.

## Controale și limite
- Nu există chat public sau comunicare între copii.
- Versiunea inițială nu include publicitate.
- Zona părinților folosește un PIN local derivat PBKDF2 pentru a reduce accesul accidental. PIN-ul nu criptează datele din IndexedDB și nu înlocuiește blocarea telefonului sau a contului de utilizator.
- Nu introduceți date sensibile în câmpurile de profil.

## Utilizare offline
După prima încărcare reușită și instalarea cache-ului PWA, shell-ul aplicației și resursele incluse în cache pot fi disponibile fără conexiune. Profilurile, progresul și misiunile sunt locale. Funcțiile care ar necesita servicii externe nu sunt incluse în această versiune.

# Confidențialitate AVENTURIO

AVENTURIO este proiectat pentru utilizare locală, cu colectare minimă de date.

## Date păstrate pe dispozitiv
- Profilurile copiilor (prenume, vârstă și avatar).
- Progresul activităților și scorurile.
- Setările locale ale aplicației.

Aceste informații sunt păstrate în IndexedDB în browserul/dispozitivul utilizat. Ștergerea datelor site-ului sau a profilului browserului poate șterge și aceste informații. Nu există sincronizare în cloud în această versiune.

## Controale și limite
- Nu există chat public sau comunicare între copii.
- Versiunea inițială nu include publicitate.
- Zona părinților este o interfață locală de administrare, nu un sistem de autentificare securizată. Nu trebuie folosită ca mecanism de protecție a accesului la date împotriva unei persoane care are deja acces la dispozitiv.
- Nu introduceți date sensibile în câmpurile de profil.

## Utilizare offline
După încărcarea inițială și instalarea cache-ului PWA, shell-ul aplicației și resursele incluse în cache pot fi disponibile fără conexiune. Funcțiile care ar necesita servicii externe nu sunt incluse în această versiune.

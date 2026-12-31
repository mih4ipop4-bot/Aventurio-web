# AVENTURIO — Checklist de acceptanță manuală după publicare

AVENTURIO 2.0 este deja publicat. Acest checklist documentează verificările manuale care mai trebuie executate pe dispozitive fizice; testele automate CI nu le înlocuiesc.

## Android
- [ ] Deschide URL-ul public în Chrome și instalează AVENTURIO pe ecranul principal.
- [ ] Închide și redeschide aplicația; verifică încărcarea și navigarea.
- [ ] Creează două profiluri de copil cu vârste diferite și verifică selectarea profilului activ.
- [ ] Deschide zona părinților, configurează PIN-ul și verifică faptul că un PIN greșit nu deblochează zona.
- [ ] Configurează o limită de utilizare de un minut și verifică ecranul de pauză; verifică faptul că zona părinților rămâne accesibilă.
- [ ] Completează o misiune, un joc, o poveste și o lecție; verifică progresul pentru profilul corect.
- [ ] Trasează o literă cu diacritică (de exemplu Ă sau Ș), ridicând degetul între linii; verifică faptul că o mișcare aleatorie nu finalizează lecția.
- [ ] Activează modul avion după prima încărcare și verifică navigarea, jocurile, lecțiile, profilurile și progresul.
- [ ] Verifică orientarea portret/landscape și dimensiunea controalelor.

## Desktop
- [ ] Deschide URL-ul public în Chrome, Edge sau Firefox.
- [ ] Verifică navigarea cu tastatura, focusul vizibil și cititoarele de ecran pentru formulare.
- [ ] Verifică atelierul de desen cu mouse-ul și exportul SVG.
- [ ] Verifică selectarea limbii română/engleză în fiecare modul.
- [ ] Verifică păstrarea profilurilor și progresului după reîncărcare.

## Backup local
- [ ] Exportă backup-ul JSON din zona părinților și verifică faptul că include profilurile, progresul și setările.
- [ ] Restaurează backup-ul și verifică faptul că datele locale sunt înlocuite numai după selectarea explicită a fișierului.
- [ ] Verifică faptul că PIN-ul local nu este inclus în backup și că fișierul este documentat ca necriptat.

## Lansare
- [ ] Verifică politica de confidențialitate și informațiile pentru părinți.
- [ ] Confirmă că nu există reclame, chat public sau colectare inutilă de date.
- [ ] Confirmă că GitHub Pages publică versiunea aprobată din ramura main.
- [ ] Confirmă URL-ul public și domeniul ales.

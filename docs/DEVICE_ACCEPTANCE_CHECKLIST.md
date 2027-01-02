# AVENTURIO — checklist de acceptanță pe telefon

Scop: verificarea manuală a versiunii integrate în `main` înainte de o lansare publică. Acest document nu declară testele fizice ca fiind efectuate; fiecare rezultat trebuie completat pe dispozitivul real.

## Datele testului

- Data:
- Dispozitiv / model:
- Versiune Android:
- Browser și versiune:
- URL testat:
- Profil copil și vârstă:
- Tester:

Folosește profiluri de test, fără date personale reale ale copiilor.

## 1. Încărcare și navigare

- [ ] Pagina principală se încarcă fără ecran gol sau erori vizibile.
- [ ] Titlul și personajele din zona principală rămân lizibile; elementele decorative nu acoperă textul.
- [ ] Meniul de jos nu acoperă profilurile sau butoanele.
- [ ] Setările de accesibilitate se deschid și se închid corect.
- [ ] Secțiunea „Mai multe activități și progres” se extinde și se restrânge.
- [ ] Fiecare misiune se deschide pe pagina proprie.
- [ ] Fiecare joc se deschide pe pagina proprie.
- [ ] „Înapoi”, „Toate misiunile” și revenirea la pagina principală funcționează.

## 2. Trasare ghidată

Testează atât orientarea portret, cât și landscape în browser, fără a presupune că site-ul blochează orientarea dispozitivului.

- [ ] Trasarea verticală de sus în jos este recunoscută.
- [ ] Trasarea verticală de jos în sus este tratată conform direcției ghidului.
- [ ] Trasarea orizontală stânga-dreapta este recunoscută.
- [ ] Trasarea orizontală dreapta-stânga este tratată conform direcției ghidului.
- [ ] O mișcare rapidă, continuă, nu este pierdută între eșantioanele pointerului.
- [ ] O trasare în afara traseului nu este acceptată ca reușită.
- [ ] Ridicarea degetului și reluarea trasării nu blochează activitatea.
- [ ] Resetarea activității permite o nouă încercare.

## 3. Misiuni, jocuri și profiluri

- [ ] O misiune poate fi începută, completată și redeschisă.
- [ ] După reîncărcarea paginii, progresul misiunii rămâne salvat.
- [ ] Jocurile se pot juca fără ca pagina să se blocheze sau să piardă comenzile tactile.
- [ ] Schimbarea profilului nu amestecă progresul copiilor.
- [ ] Ghidul/personajul și conținutul adaptat vârstei corespund profilului selectat.
- [ ] Mini Memory pentru 3–4 ani afișează 4 cărți (2 perechi).
- [ ] Activitatea de litere pentru 5–6 ani include Ă, Â, Î, Ș și Ț.
- [ ] Forest Patterns pentru 5–6 ani afișează secvențele tematice dedicate.

## 4. Atingere, aspect și accesibilitate

- [ ] Butoanele și linkurile pot fi apăsate ușor, fără atingeri accidentale.
- [ ] Nu există suprapuneri orizontale la lățimea telefonului.
- [ ] Textul nu este tăiat la mărirea fontului.
- [ ] Contrastul și dimensiunea textului rămân confortabile.
- [ ] Comenzile „Liniște”, „Fără cronometru” și „Citire ușoară” pot fi găsite în setările de accesibilitate.
- [ ] Meniurile și dialogurile pot fi închise și redeschise fără blocare.

## 5. Offline și persistență

Execută după ce site-ul a fost încărcat complet cel puțin o dată.

- [ ] Cu internetul dezactivat, aplicația instalată/încărcată anterior se deschide.
- [ ] O activitate disponibilă offline poate fi începută și completată.
- [ ] Progresul rămâne disponibil după reîncărcare în modul offline.
- [ ] După reconectarea la internet, aplicația continuă să funcționeze normal.

Notă: AVENTURIO folosește stocare locală; ștergerea datelor browserului sau resetarea dispozitivului poate elimina progresul. Nu introduce date reale în test.

## 6. Raportarea problemelor

Pentru fiecare problemă notează:
1. dispozitivul și browserul;
2. profilul de test și activitatea;
3. pașii exacți pentru reproducere;
4. rezultatul așteptat și rezultatul observat;
5. captură de ecran sau înregistrare, dacă este utilă.

## Criteriu de acceptare

Testarea pe telefon este considerată trecută numai după ce toate punctele critice din secțiunile 1–3 și 5 au fost verificate pe un dispozitiv real, iar problemele blocate au fost remediate și retestate.

Nu activa funcții audio și nu modifica arhitectura de criptare în cadrul acestei verificări. Audio rămâne pentru etapa de testare completă; criptarea necesită aprobare separată.

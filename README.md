# ARG Puzzle Sajt — README

## FOLDER STRUKTURA (ovo je jedino što ti treba)

```
puzzle-site/          ← ROOT — sve ide ovde, nema podfoldera za levele
│
├── index.html        ← Login stranica (ulazna tačka)
├── hub.html          ← Hub sa 3x3 gridom
├── tutorial.html     ← Tutorijal (lavirint puzzle)
├── tutorial.png      ← Slika lavirinta
│
├── t1.html           ← Tekst 1 (prazan placeholder)
├── t2.html           ← Tekst 2 (prazan placeholder)
├── t3.html           ← Tekst 3 (ima fake reklamu!)
├── t4.html           ← Tekst 4 (prazan placeholder)
├── t5.html           ← Tekst 5 (prazan placeholder)
├── t6.html           ← Tekst 6 (prazan placeholder)
├── t7.html           ← Tekst 7 (prazan placeholder)
├── t8.html           ← Tekst 8 (prazan placeholder)
│
├── css/
│   ├── hub.css       ← Stilovi za hub.html
│   └── index.css     ← Stilovi za index.html
│
└── js/
    ├── hub.js        ← Logika huba (unlock, modali, katalog, reklama)
    └── index.js      ← Logika login stranice (lozinka, tajni link)
```

## GITHUB PAGES SETUP
1. Napravi novi GitHub repo (npr. "poklon")
2. Stavi SVE fajlove direktno u root repo (ne u podfolder)
3. Idi na Settings → Pages → Source: main branch / root
4. Sajt će biti na: https://TVOJE_IME.github.io/poklon/

## LOCALSTORAGE KLJUČEVI
| Ključ               | Vrednost  | Šta znači                              |
|---------------------|-----------|----------------------------------------|
| hubAccessed         | "true"    | Igrač je bio na hubu — pojavljuje se "Idi u Hub" dugme |
| secretFound         | "true"    | Igrač je našao Ctrl+A tajni link       |
| tutorialCompleted   | "true"    | Tutorijal završen — 8 levela otključano |
| level_1_cleared     | "true"    | Tekst 1 rešen (isto za 2-8)           |
| cat1 – cat4         | "true"    | Pronađene mace u CATalogu             |

## KADA ZAVRŠIŠ LEVEL — šta dodaš u tN.html
Na kraju svakog levela (kad igrač reši puzzle), pozovi:
```js
localStorage.setItem('level_N_cleared', 'true');
window.location.href = 'hub.html';
```
Zameni N sa brojem levela (1-8).

## LOZINKE — gde se menjaju
- Login lozinka:    js/index.js  → CORRECT_PASSWORD
- Tutorial lozinka: tutorial.html → const CORRECT = '...'
- Reči fragmenata:  js/hub.js   → LEVELS objekt, word polja

## DEV ALATI (otvori browser konzolu na hub.html)
```js
resetProgress()    // briše sve, vraća na početak
resetLevel(3)      // poništava samo Tekst 3
debugFindCat(2)    // simulira pronalazak mace #2
```

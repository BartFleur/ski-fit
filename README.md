# Ski-fit

Samen in een maand fit voor de skivakantie: 5 trainingen per week van ongeveer 13 minuten, met uitleg, timer, geluid, vinkjes en beloningen.

## Online zetten met GitHub Pages

1. Maak op GitHub een nieuwe **public** repository, bijvoorbeeld `ski-fit`.
2. Kies **uploading an existing file** en sleep alle bestanden en mappen uit deze map erin. Klik op **Commit changes**.
3. Ga naar **Settings > Pages**. Kies bij Source **Deploy from a branch**, daarna `main` en `/ (root)`, en klik op **Save**.
4. Na een paar minuten staat de app op `https://JOUWNAAM.github.io/ski-fit/`.

## Op je telefoon

- **iPhone:** open de link in Safari, tik op Deel en kies **Zet op beginscherm**.
- **Android:** open de link in Chrome, tik op het menu en kies **Toevoegen aan startscherm**.

## Firebase

- Publiceer de inhoud van `firestore.rules` in Firebase onder **Firestore > Rules**. Alleen jullie account kan dan bij de gegevens.
- De config in `sync.js` is openbaar en geen wachtwoord. Zet nooit jullie wachtwoord of een service account-sleutel in deze map.

## Aanpassen

- `data.js`: oefeningen, teksten, schema en beloningen
- `figuur.js`: de bewegende voorbeelden
- `style.css`: kleuren en vormgeving

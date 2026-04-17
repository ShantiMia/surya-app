# Prakasha Vimarsha
## Jyotisha as a Path of Self-Recognition

A 60-card Vedic oracle deck companion app.

---

## Folder Structure

```
prakasha-vimarsha/
├── index.html              ← The app. Open this in a browser.
├── manifest.json           ← PWA — makes it installable on phones
├── sw.js                   ← Service worker — enables offline use
├── css/
│   └── styles.css          ← All styles
├── js/
│   └── app.js              ← App logic
├── data/
│   ├── planets.js          ← 9 planet cards + full Inner Teachings
│   ├── signs.js            ← 12 sign cards (Inner Teachings to add)
│   ├── houses.js           ← 12 house cards (Inner Teachings to add)
│   └── nakshatras.js       ← 27 nakshatra cards (Inner Teachings to add)
└── images/
    ├── planets/            ← surya.jpg, chandra.jpg etc
    ├── signs/              ← mesha.jpg, vrishabha.jpg etc
    ├── houses/             ← first-house.jpg etc
    ├── nakshatras/         ← ashwini.jpg etc
    └── card-back.png       ← Card back design
```

---

## Adding a New Card Image

1. Generate the image
2. Save it to the correct `/images/[category]/` folder
   - Name format: `lowercase-name.jpg` e.g. `mesha.jpg`, `first-house.jpg`
3. The card in `data/[category].js` already references this path
4. Drag the whole folder to Netlify — done

## Adding Inner Teachings

Open `data/signs.js` (or houses.js / nakshatras.js)
Find the card by name
Replace the `illuminate:` field with the full HTML teaching

---

## Deploy to Netlify

1. Open netlify.com
2. Drag the entire `prakasha-vimarsha` folder onto the deploy zone
3. Your app is live

---

## Card Categories

| Category | Count | Border | File |
|----------|-------|--------|------|
| Navagraha · Planets | 9 | Gold | data/planets.js |
| Rashi · Signs | 12 | Crimson | data/signs.js |
| Bhava · Houses | 12 | Ultramarine | data/houses.js |
| Nakshatra | 27 | Violet | data/nakshatras.js |


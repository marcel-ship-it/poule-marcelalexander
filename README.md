# De Poule-Agent

Live WK 2026 poule-cockpit voor marcelalexander.ai.
Standen, doorgangskansen en bracket worden elke ochtend automatisch ververst door een AI-agent die `data.js` herschrijft uit de openfootball-feed + Opta + Scorito.

- Statische site (geen build). Publish dir = root.
- Alle dynamische data: `data.js` (window.WKDATA). Opmaak: `style.css` + per-pagina HTML.

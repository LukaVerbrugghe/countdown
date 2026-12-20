# Countdown

A fancy, mobile-friendly countdown page. Live at **https://lukaverbrugghe.github.io/countdown-claude/**

## Add or remove a countdown

Edit [`js/countdowns.js`](js/countdowns.js), which holds one array, `COUNTDOWNS`:

```js
{
  title: "Christmas",        // required
  date: "2026-12-25",        // required: "YYYY-MM-DD" or "YYYY-MM-DDTHH:mm" (local time)
  emoji: "🎄",               // optional
  note: "Lights & food",     // optional subtitle
  color: "#ff5e7e",          // optional accent colour
  start: "2026-12-01",       // optional: shows a progress bar from this date
},
```

Cards sort themselves (soonest first, finished ones last). Push to `main` and GitHub Pages redeploys.

## Run locally

```
python -m http.server 5173
```

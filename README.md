# The AIML Club website (React + Vite)

Live address: https://rakadv007.github.io/AIML_CLUB/

## Run it on your computer

```
npm install
npm run dev
```

Then open http://localhost:5173/AIML_CLUB/

## Put it on GitHub Pages

```
npm run deploy
```

This builds the site into `dist/` and pushes the result to the `gh-pages` branch. Run it again after every change
you want online.

The first time only, open Settings > Pages in this repository and set the source to "Deploy from a branch",
branch `gh-pages`, folder `/ (root)`.

If the repository is ever renamed, change `base` in `vite.config.js` and `homepage` in `package.json` to match.

## Where to edit things

- `src/data/tiers.js`: the four tiers, what each opens up, and their tasks
- `src/data/tracks.js`: the three tracks and their syllabi
- `src/data/calendar.js`: club calendar dates and holidays
- `src/components/`: one file per section of the page, with that section's text
- `src/lib/`: calendar rules, smooth scrolling and the hand animation
- `src/styles.css`: all styling

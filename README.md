# The AIML Club website (React + Vite)

React port of the AIML Club page. Same markup, same CSS (`src/styles.css`), same animations.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Where to edit things
- `src/data/advancements.js`: tiers, points, requirements, task slots (tasks are still hollow; fill them in here)
- `src/data/tracks.js`: the three tracks (add the detailed syllabi here when they are ready)
- `src/data/workforces.js`: workforce cards and descriptions
- `src/components/*`: one component per section
- `src/styles.css`: all styling

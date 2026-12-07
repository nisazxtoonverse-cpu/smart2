# SMART FARMER

SMART FARMER is a browser-only Sinhala agricultural technology website for Sri Lankan farmers. It is built with plain HTML5, CSS3 and vanilla JavaScript, with no framework or backend dependency.

## Run locally

From the project directory, start any static web server. With Python installed:

```bash
python3 -m http.server 3000
```

Open `http://localhost:3000` in a modern browser. The managed preview uses the same command on port `3000`.

## Project files

- `index.html` — the complete Sinhala website structure and content.
- `style.css` — responsive visual system, components, motion and accessibility styles.
- `script.js` — crop filtering, crop detail modal, weather selector, market table and chart, assistant demo, disease image preview, validation and navigation interactions.
- `assets/` — local agricultural image assets used by the page.
- `manus-routes.json` and `public/manus-routes.json` — the single-page route manifest.
- `plan.md` — implementation and design direction.
- `TODO.md` — delivery outcomes carried from the project brief.

## Demo-state notes

Weather values, market prices and the assistant responses are explicitly demonstration data/logic. The disease section previews an uploaded image but does not diagnose it. Community and contact forms validate input but do not save or send submissions because no backend is configured. Connect a verified weather source, market data source, AI service or backend before presenting those features as live.

## Publish with GitHub Pages

1. Create a new GitHub repository and keep it public if the site should be publicly accessible.
2. Copy the project files into the repository root, preserving the `assets/` folder.
3. Commit and push the `main` branch.
4. In GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and the `/ (root)` folder, then save.
5. GitHub Pages will publish `index.html` as the site entry point. If the repository is a project site, use relative asset paths as already provided.

The site is static, so no build step is required for GitHub Pages.

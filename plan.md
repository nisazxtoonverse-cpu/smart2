# SMART FARMER — Implementation Plan

## Scope
Build a responsive, browser-only Sinhala agricultural technology website in plain HTML, CSS and vanilla JavaScript. The experience will be delivered as a single-page website with semantic anchor sections, a persistent navigation bar, and progressively enhanced interactions that work without a server.

## Implementation approach
- Use `index.html` as the semantic page shell and content source for the visible editorial sections.
- Use `style.css` for the premium Sri Lankan agri-tech visual system, responsive layouts, mobile navigation, motion, cards, data panels, modal states and accessible focus styles.
- Use `script.js` for crop searching/filtering, crop detail modal, district weather selection, market filtering and trend bars, assistant demo responses, disease-image preview, form validation, navigation controls and scroll reveal.
- Use local images in `assets/` for the paddy, greenhouse and tea visual language. No remote image dependency is required for the page to render.
- Serve `public/manus-routes.json` as the route manifest required by the managed preview workflow.
- Keep weather, market prices and AI assistance clearly labeled as demonstration data or demonstration logic because no external API/backend is configured.

## Design direction
Three candidate styles:
1. **Island Field Journal** — editorial farm photography, warm paper surfaces and hand-marked data notes. Probability 0.06.
2. **Canopy Intelligence** — deep forest green, luminous leaf-green accents and dashboard panels shaped by irrigation lines. Probability 0.07.
3. **Rural Future Commons** — soft pastel blocks, civic typography and community-first illustration. Probability 0.05.

Chosen style: **Canopy Intelligence**.

- **Design movement:** Contemporary agri-tech editorial with the restraint of a climate dashboard and the warmth of a field notebook.
- **Core principles:** evidence before decoration; calm, legible information; technology in service of everyday farming; local landscape as the emotional anchor.
- **Color philosophy:** forest green carries trust and stewardship; fresh greens signal action and growth; grain-gold gives small moments of optimism and harvest energy; white and pale mint keep dense information breathable.
- **Layout paradigm:** offset editorial sections with asymmetric image-and-data compositions instead of uniform centered grids. A left rail of labels and a right field of cards repeats the feel of irrigation channels.
- **Signature elements:** rounded corner brackets around data cards, fine contour-line texture behind hero panels, and grain-gold marker bars for active states and chart trends.
- **Interaction philosophy:** every interaction should reveal useful context. Filters narrow information, cards open detail, and forms explain when a backend is not attached instead of pretending to save.
- **Animation:** slow ambient hero drift, short reveal transitions on scroll, subtle number count-up, and small lift/focus states on cards. Avoid distracting motion on data panels.
- **Typography system:** Noto Sans Sinhala throughout; heavy display weight for Sinhala headlines, medium body copy, and compact uppercase-style metadata only where it is the official brand name. Large line-height supports Sinhala readability.
- **Brand essence:** a practical digital companion that connects Sri Lankan farming wisdom with responsible technology; calm, practical, hopeful.
- **Brand voice:** concise, respectful and action-oriented. Example lines: “අද දැනුමෙන් හෙට අස්වැන්න ශක්තිමත් කරමු.” and “දත්ත කියවන්න, බිම තේරුම් ගන්න, වගාව දියුණු කරන්න.”
- **Wordmark & logo:** the official brand name sits beside a simple sprouting-leaf mark built from two curved strokes and a small grain dot, suggesting a seed becoming a signal.
- **Signature brand color:** `#0e5a43`, a deep living green that feels distinctly agricultural but modern.

## Project structure
- `index.html` — all visible Sinhala content, semantic sections and accessible interaction targets.
- `style.css` — tokens, layout, responsive rules, components and motion.
- `script.js` — local datasets and progressive-enhancement behavior.
- `assets/` — local agricultural image assets.
- `public/manus-routes.json` — route manifest for the managed preview.
- `TODO.md` — acceptance outcomes carried forward from the brief.

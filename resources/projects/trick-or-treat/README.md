# Trick or Treat

2026 USC three-person tabletop project. User confirmed role: Designer. Duration and more specific individual responsibilities have not been supplied. Credit game design to Chunyu Ji, Lejie Lin, and Peggy Zhu; describe documented iterations as team decisions.

## Portfolio presentation

The user confirmed personally using Figma and paper prototypes. They plan to explore a future digital adaptation and prefer a browser game, with Unity as another possibility. The public page describes the browser version as a future direction; no digital implementation is claimed or started.

`resources/trick-or-treat-case.js` and `.css` provide the focused case study for `project-detail.html?project=trick-or-treat`. Other projects retain their existing renderers. The listing cover remains; the detail page prioritizes physical prototype and playtest evidence.

## Sources

- `rules-v4-page-01.png` and `rules-v4-page-02.png`: current supplied rules, inspected visually. The rules cover 4 players, 6×6 baskets, starting cards, drawing/placement, Trick Card effects, connected-group scoring, Top-Select bonuses, and end conditions.
- `project-presentation.pptx`, slides 4–6: cooperative-to-competitive redesign, layering, expanded Trick effects, Treat deck reduction from 48 to 39, and three-card Trick hand limit.
- Slides 7–10: week-one and week-two qualitative playtest descriptions; giving everyone a starting Trick Card and changing effects to encourage interaction. No sample size, measured effect, or numerical outcome is claimed.
- Slides 11–13: future testing, balancing strategy and sabotage, rule-reading time, and AI-assisted artwork with manual Photoshop fixes.
- `playtest-session.png` and `prototype-components.png`: supplied physical evidence. Small source sizes are retained; previews do not add visual details.
- `rulebook-v3.pdf` is an earlier image-only rulebook, retained as source. The webpage uses the later v4 reference sheets and does not mislabel v3 as the current rules.

## Web assets

`rules-reference-01.webp` and `rules-reference-02.webp` are 1600-pixel-wide previews of the supplied v4 sheets. `playtest-session.webp` and `prototype-components.webp` preserve the source photo dimensions. Originals remain unchanged. Combined previews are approximately 610 KB; the 16 MB original rule-sheet PNGs are not loaded on the page.

## Useful additions

Current labels: section heading is `Component`; Top-Select, Treat, and Trick labels are below their respective fans. The large basket now has a `Basket` caption below it, as requested. No individual card captions or enlargement links were restored. Basket dimensions and mobile spacing account for its new caption.

Latest layout update: the user requested restoring the pumpkin basket as a large right-side visual next to the three card fans. At desktop widths it is 260–340px wide and rises 38px above the section divider; below 1000px it flows below the fans to avoid overlap. No caption or enlargement is attached. All nine Treat layouts (preview IDs 10–18) now form the middle fan with a tighter spread; Top-Select and Trick retain three faces each and all cards retain equal widths. The desktop divider stops before the basket instead of crossing behind it. Earlier notes about basket removal or three sampled Treat layouts describe previous iterations.

### November 11 component artwork

Current presentation: three compact card fans, with three Top-Select faces (Chocolate, Hard Candy, Marshmallow), three sampled Treat layouts (01, 05, 08), and three Trick faces (Change, Reset, Steal). All cards share the same width and retain their original aspect ratios. Basket and individual captions removed at user request. Hover and keyboard focus draw a card upward; touch toggles the same preview and Escape/outside interaction clears selection. No enlargement links or full catalog. Responsive spacing and reduced-motion handling are scoped to ToT. The original import details below describe available assets, not the current displayed selection.

- User supplied 21 high-resolution PNGs in `component/`; originals unchanged.
- `component-previews/` contains 420px and 1000px WebP versions with transparency retained. IDs are the zero-based sorted original filenames at import time. Keep that mapping stable when regenerating.
- Page displays the board, all nine Treat layouts, five Trick fronts, three Top-Select fronts, and two backs. Extra layouts and backs use ordinary expandable sections.
- `image 33.png` is an incomplete alternate Reset card and is omitted in favor of the completed `Reset 1.png`.
- The supplied Share card has no effect text. Its illustration is displayed as supplied; no new rule text was invented. A completed Share face is a useful follow-up asset.
- Artwork is not presented as a photograph or attributed solely to Chunyu; existing team credits remain.

- Specific individual design contributions and project duration.
- Higher-resolution playtest and component photos.
- One concrete before/after example of a revised Trick Card.

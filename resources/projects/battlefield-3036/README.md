# Battlefield 3036

2026 USC tabletop team project. The supplied rule sheet credits Chunyu Ji, Xinrui Wang, and Emily Cai for game design; Chunyu Ji and Xinrui Wang for rules editing; Emily Cai for graphic design; ChatGPT for illustration. Duration has not been confirmed.

## Portfolio

The user confirmed personally using Figma and Adobe Photoshop for this project. Both are listed in Software & Tools alongside paper prototypes and printed cards; this does not change the existing team graphic-design credit.

`resources/battlefield-case.js` renders this project using the shared tabletop styles in `resources/trick-or-treat-case.css`. No other project's content is replaced. The page distinguishes illustrated board setup, early physical prototype, and prototype play photos.

## Sources

- `rules-v1-page-01.jpg` and `rules-v1-page-02.jpg`, visually inspected: components, 3/4-player setup, escape and last-survivor victories, d4 movement, simultaneous action choices, mines, and special tiles. The rulebook PDF is image-only and retained unchanged.
- `project-presentation.pptx`, slide 4: game ended too quickly / strategy too simple; expanded route and special tiles; Stealth and Grappling Hook additions.
- Slides 3 and 5: intended risk/strategy tension, dramatic position changes, communication, alliances, and betrayal.
- Slide 6: explicit interaction, excessive randomness, and experiences in varying game states as design takeaways. Do not present these as measured outcomes or claim quantitative improvement.

## Extracted web assets

- `board-layout.webp`: slide 2, `ppt/media/image13.png`, illustrated setup (1280 × 513).
- `early-prototype.webp`: slide 4, `image1.png`, handmade prototype (1280 × 592).
- `playtest-session.webp`: slide 5, `image15.png`, prototype session (720 × 960).
- `action-stealth.webp` / `action-grappling-hook.webp`: slide 4, `image12.png` / `image2.png`, card artwork at source dimensions.
- `rules-reference-01.webp` / `rules-reference-02.webp`: 1800 × 1165 previews of supplied rule sheets. Original JPEGs are retained and are not loaded by the detail page.

## November 7 visual update

- User-supplied `封面16比9.png` (6688 × 3764) and `封面4比3.png` (5068 × 3764) are the current cover designs. Original files remain unchanged.
- `cover-wide-{1280,2400}.webp` serve the desktop detail cover; `cover-compact-{800,1600}.webp` serve the mobile cover without cropping. A separate link opens the full-resolution wide PNG.
- `thumbnail-{640,1280}.webp` serve the project listing, using the user's new `缩略图.png` from the original BattleField3036 folder. `thumbnail-source.png` preserves a local copy (6160 × 3764). The image frame uses the source aspect ratio to show every edge. Earlier `artwork-preview-*` and `cover-card-*` versions are retained but no longer used in the listing.
- `action-card-fan.webp` is a compressed copy of `屏幕截图 2026-11-07 022333.png` (769 × 631). It is a card-art presentation, not a photograph of play.
- Quality-88 WebP keeps the largest cover around 325 KiB instead of the original 10.5 MiB. The page also explains the premise, win conditions, and credits as HTML, independently of the image typography.

## Useful additions

### November 11 component artwork

Latest adjustment: Terrain includes all five supplied strips (regular 15, Ambush 01, Airstrike 12, Barbed Wire 13, Maintenance 14), statically stacked with intrinsic height. Red/orange Action Cards have a wider fan spread; only that group remains interactive. Four group labels still align along the bottom on desktop.

Current user revision: only the red/orange action-card family forms an interactive fan (IDs 8, 9, 10, 11, 18, 21). Terrain strips are static and vertically arranged. Mines are a static side-by-side pair: blank tile 00 and mine tile 02; the previous mine-themed back is omitted. Health remains unchanged. Only action cards have hover/focus/touch draw-out behavior; static components have no buttons or enlargement links. This supersedes the earlier interactive terrain and mine grouping below.

Latest layout: `Component` now contains four evenly spaced families: Action Cards (Detonate, Shield, Grappling Hook, Stealth), Terrain (Airstrike, Barbed Wire, Maintenance), Mines (two supplied tile faces), and Health (three-heart marker). Card families use fan layouts with hover/focus draw-out and touch selection. Family labels sit below, no image enlargement is enabled, and the following section has a compact 28px gap. Desktop uses four columns; smaller viewports use two. This replaces the earlier six-item strip described below. ToT content is unchanged.

Current presentation: six representative components only (Detonate, Shield, Grappling Hook, Stealth, Airstrike terrain, mine tile). User requested no image enlargement and no full catalog; the component section contains neither links nor expandable galleries. The original import details below describe available assets, not the current displayed selection.

- User supplied 24 PNGs in `comopnent/` (original folder spelling retained); originals unchanged.
- `component-previews/` contains 420px and 1000px WebP versions with transparency retained. IDs are the zero-based sorted original filenames at import time. Keep that mapping stable when regenerating.
- All supplied artwork appears in grouped galleries: four representative action cards, eleven additional action variants, five route strips, and four tile/status images.
- Ambush, Airstrike, Barbed Wire, and Maintenance names are read from the artwork. No unprovided Ambush rule is invented or substituted into the existing rules reference.
- Numbered Detonate faces are labeled by their printed number; no missing variant is synthesized.
- Artwork remains a team visual-design artifact; existing graphic-design and illustration credits remain unchanged.

1. A clear overhead photograph of the assembled final physical game.
2. A short action sequence: initial position, selected/revealed cards, resulting position or health.
3. Before/after terrain or card designs, with actual playtest notes.
4. Project duration and more specific personal design contributions.

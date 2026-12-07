---
version: 1
slug: "src-views-homeview-vue"
primary_target: "src/views/HomeView.vue"
related_targets: ["src/components"]
---

# Home (portafolio)

Scope: `src/views/HomeView.vue` and its sections (header, hero, UX cases, projects, about, experience, contact, footer). Mode: Experience.

Audience: recruiters and UX leads scanning between candidates on an office laptop. Job: in one viewport know who he is and that his cases show how he researches before deciding; open a case. Secondary: CV, contact. Constraints: bilingual parity, no "desarrollador" titles, CV-backed claims only, light and dark themes.

Direction chosen without a decision page: the user delegated every visual decision ("te lo dejo a tu criterio, puedes cambiar colores y diseño"); the roll's assigned direction was built as dealt. Code-led (no image generation).

## Direction contract

THESIS: The portfolio is a transit line through his way of working: every section is a station, every UX case is its own colored line with four stops (Descubrir, Definir, Desarrollar, Entregar). It refuses the developer-portfolio template (hello hero, skill marquee, tabbed galleries).

OWN-WORLD: Wayfinding-system grammar: flat signal colors per line (magenta for cases, amber for projects, green for experience, blue for contact), circular station dots on a thick rounded route stroke, roundel signs pairing a colored disc with a drawn pictogram and a station name. Overpass, a highway-signage sans, carries display and text. Cool white platform ground in light, deep tunnel slate in dark; color owns route strokes and sign discs, never decoration.

STORY: The visitor understands he is a Software Engineer who designs, believes he researches before deciding because each case shows its four stops, and opens a case; CV and contact stay one step away.

FIRST VIEWPORT: Left two thirds: name, "Ingeniero en Software" at display scale, one-line tagline, then a horizontal route diagram of his process (Investigar, Definir, Diseñar, Entregar) as stations on a magenta line ending at the primary action "Ver casos UX"; "Descargar CV" as secondary. Right: his photo inside a large station roundel with a colored ring. Header is a line map: nav items are stations on a thin route, the active one filled.

FORM: Mexico City-style metro wayfinding system, position 4 on the ordered list; seed:300d5536e6ac41f6. Signature interaction: the station you are in fills on the header line as you scroll; the route stroke draws once on load. Motion grammar: lines draw, dots fill, nothing floats in.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

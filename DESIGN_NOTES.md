# Design notes

- 2026-11-29: Chose the original War Room Map over the other round-one and round-two layouts. It is built without the tappable beaches from the Plotting Table page.
- Colors and type roles live in `src/styles/tokens.css`. Headings are Barlow Condensed, body is Source Serif 4, both self-hosted so visitors' browsers don't call a font service.
- Mobile-first: base styles are the phone layout; `min-width` queries at 700px, 900px and 1000px add columns.
- Map: the English Channel is on top and France below, with beaches west to east. The mockup had them reversed. It is a schematic, not to scale.
- On phones, alternate beach names drop a line so they don't collide.

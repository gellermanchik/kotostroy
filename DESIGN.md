# КОТОСТРОЙ: Design System

- Theme Scene: Sunlit Moscow architectural showroom and printed project monograph in warm daylight.
- Color Strategy: Restrained warm architectural surfaces (`#F4F1EA` plaster, `#FAF8F4` elevated sheet, `#E9E3D7` sunk plaster) + graphite ink (`#17181A`, muted `#52555A`) + 1px drafting grid (`#D5CEC0`) + one committed terracotta-vermilion developer stamp accent (`#C84628`, hover `#A8381E`). Blueprint toggle mode uses `#1B2838` slate blue + `#8CB8E8` CAD linework.
- Typography: `Unbounded` (display headings), `Golos Text` (Cyrillic body copy, max 68ch), `Martian Mono` (dimensions, sheet markers, tabular prices). Zero banned AI-reflex fonts.
- Geometry & Elevation: `0px` radius on architectural frames, grids, buttons, and spec tables; `2px` max on inputs and material swatches. Hairline `1px` borders only; no decorative drop shadows or glassmorphism.
- Motion: Lenis smooth scroll synced to GSAP ScrollTrigger (desktop non-reduced-motion only); Motion (`motion/react`) for discrete interactive transitions with `[0.22, 1, 0.36, 1]` easing (zero spring bounce); pure CSS `grid-template-rows` FAQ accordion and `steps(24)` thermal contract print reveal.

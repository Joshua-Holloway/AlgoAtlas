# Design system

The selected Hybrid design combines a persistent developer-style sidebar with a technical laboratory aesthetic. No emojis or decorative stock imagery.

## Colour tokens

The canonical values live in src/styles/tokens.css.

| Role | Hex |
| --- | --- |
| Background | #0B1324 |
| Sidebar | #0F1B2D |
| Surface | #122035 |
| Border | #283B53 |
| Primary | #2DD4BF |
| Main text | #F1F5F9 |
| Secondary text | #94A3B8 |
| Active operation | #F59E0B |
| Success | #22C55E |
| Error | #EF4444 |

Use amber for an active comparison or operation, green for success and red for invalid inputs. Never communicate state by colour alone; use text, outlines and labels as well.

## Typography and layout

Inter and JetBrains Mono are preferred, with system font fallbacks. No external font download or icon dependency is required by the starter. Use 4/8/12/16/24/32/48/64px spacing where practical, an 8px card radius, a 248px desktop sidebar and a 64px header. The sidebar becomes a menu on smaller screens.

Use the small SVG Icon component for navigation and consistent technical SVG diagrams for topic illustrations. Keep stroke widths and colours coherent. Avoid emoji, gratuitous animation and excessive visual noise. Keyboard focus, readable contrast, meaningful labels and reduced motion are part of the design.
